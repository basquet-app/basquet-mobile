import { useSyncExternalStore } from "react";
import { NOTIFICATIONS } from "@/data/notifications";

// Read state shared by the bell badge and the Notifications screen; in memory until the API exists.
let items = NOTIFICATIONS;
const listeners = new Set<() => void>();

function set(next: typeof items) {
  items = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useNotifications() {
  const list = useSyncExternalStore(subscribe, () => items);
  return {
    items: list,
    unreadCount: list.filter((n) => n.unread).length,
    markRead: (id: string) => set(items.map((n) => (n.id === id ? { ...n, unread: false } : n))),
    markAllRead: () => set(items.map((n) => ({ ...n, unread: false }))),
  };
}
