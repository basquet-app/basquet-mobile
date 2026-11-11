import { api } from "./client";

// Status and code of a failed request; read off the error so it works whatever threw it.
export const errorStatus = (error: unknown) => (error as { status?: number } | null)?.status;
export const errorCode = (error: unknown) => (error as { code?: string } | null)?.code;

// Endpoints the backend is still building answer 404; screens then show their empty state instead of an error.
export async function apiOr<T>(path: string, fallback: T): Promise<T> {
  try {
    return await api<T>(path);
  } catch (error) {
    if (errorStatus(error) === 404) return fallback;
    throw error;
  }
}
