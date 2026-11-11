import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { toNotification } from "@/api/mappers";
import type { NotificationDto } from "@/api/types";
import type { AppNotification } from "@/types/notification";

const NONE: AppNotification[] = [];

export const notificationsQuery = {
  queryKey: ["notifications"],
  queryFn: async () => (await api<{ notifications: NotificationDto[] }>("/notifications")).notifications.map(toNotification),
};

// Shared by the tab badge and the Notifications screen; marking read shows at once, then tells the server.
export function useNotifications() {
  const client = useQueryClient();
  const items = useQuery(notificationsQuery).data ?? NONE;
  const markRead = (ids?: string[]) => {
    client.setQueryData<AppNotification[]>(notificationsQuery.queryKey, (list = []) => list.map((n) => (!ids || ids.includes(n.id) ? { ...n, unread: false } : n)));
    api("/notifications/read", { method: "POST", body: ids ? { ids } : {} }).catch(() => client.invalidateQueries({ queryKey: notificationsQuery.queryKey }));
  };
  return {
    items,
    unreadCount: items.filter((n) => n.unread).length,
    markRead: (id: string) => markRead([id]),
    markAllRead: () => markRead(),
  };
}
