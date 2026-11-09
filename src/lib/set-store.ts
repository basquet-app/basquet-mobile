import { useSyncExternalStore } from "react";

// A tiny in-memory set that components can subscribe to; stands in for the API until it exists.
export function createSetStore(initial: string[]) {
  let items = initial;
  const listeners = new Set<() => void>();
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  return {
    toggle(id: string) {
      items = items.includes(id) ? items.filter((x) => x !== id) : [...items, id];
      listeners.forEach((l) => l());
      return items.includes(id);
    },
    get: () => items,
    use: () => useSyncExternalStore(subscribe, () => items),
  };
}
