import { router } from "expo-router";
import { APP_VERSION } from "@/constants/app-version";
import { API_URL } from "@/constants/env";
import { scrubText } from "@/lib/observability/scrub";

// A failed request, with the backend's message so screens can show it.
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly reasons: string[] = [],
    // Any extra fields the backend sent with the error, e.g. which basket already exists.
    readonly details: Record<string, unknown> = {},
  ) {
    super(message);
  }
}

type TokenGetter = () => Promise<string | null>;
let getToken: TokenGetter = async () => null;

// The auth bridge hands over Privy's token getter once the SDK is ready; every request asks it for a fresh token.
export function setTokenGetter(getter: TokenGetter) {
  getToken = getter;
}

type ErrorListener = (error: unknown, request: string) => void;
let onError: ErrorListener = () => undefined;

// The query client registers one listener: it reports server errors and reacts to the location gate, for reads and writes alike.
export function setErrorListener(listener: ErrorListener) {
  onError = listener;
}

// Long enough for a slow network, short enough that a dead one fails and the screen can say so.
const TIMEOUT_MS = 15_000;

type RequestOptions = { method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"; body?: unknown; idempotencyKey?: string };

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  try {
    return await send<T>(path, options);
  } catch (error) {
    // Gift codes are secrets anyone can claim with: scrubbed out of reports.
    onError(error, `${options.method ?? "GET"} ${scrubText(path).split("?")[0]}`);
    throw error;
  }
}

async function send<T>(path: string, { method = "GET", body, idempotencyKey }: RequestOptions): Promise<T> {
  const token = await getToken();
  // Guests can browse but not act: a write without a session goes to sign-in, wherever it came from.
  if (!token && method !== "GET") {
    router.push("/sign-in");
    throw new ApiError(401, "sign_in_required", "Sign in to do that");
  }
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      "x-app-version": APP_VERSION,
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (res.status === 204) return undefined as T;
  const data = await res.json().catch(() => undefined);
  // A body cut off mid-download (connection dropped, app backgrounded) is a failed request, so the query retries instead of
  // treating an empty object as the answer.
  if (res.ok && data === undefined) throw new ApiError(0, "incomplete_response", "The connection dropped. Try again.");
  if (!res.ok) {
    const error = ((data ?? {}) as { error?: { code?: string; message?: string; reasons?: string[] } & Record<string, unknown> }).error;
    throw new ApiError(res.status, error?.code ?? "error", error?.message ?? `Request failed (${res.status})`, error?.reasons ?? [], error ?? {});
  }
  return data as T;
}

// One key per user action, so a retried tap never places a second order or gift.
export function newIdempotencyKey() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
