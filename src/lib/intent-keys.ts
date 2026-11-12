import { newIdempotencyKey } from "@/api/client";

// One idempotency key per thing the person asked for. Asking again for the same thing (a retry after a dropped connection)
// reuses the key, so the backend answers with the first order instead of placing a second. settled() starts fresh.
export function intentKeys() {
  const held = new Map<string, string>();
  return {
    for(request: string) {
      const key = held.get(request) ?? newIdempotencyKey();
      held.set(request, key);
      return key;
    },
    settled() {
      held.clear();
    },
  };
}
