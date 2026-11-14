import { useRouter } from "expo-router";
import { EmptyState } from "@/components/ui/EmptyState";

type NotificationsEmptyProps = { unreadOnly: boolean; onShowAll: () => void };

// Empty Notifications: a soft bell, a line that fits the filter, and the one useful next step.
export function NotificationsEmpty({ unreadOnly, onShowAll }: NotificationsEmptyProps) {
  const router = useRouter();
  return (
    <EmptyState
      size="page"
      icon="bell"
      title={unreadOnly ? "Nothing new" : "No notifications yet"}
      line={unreadOnly ? "You’ve read everything. New gifts, buys and price moves show up here first." : "Gifts, buys and big price moves show up here."}
      action={unreadOnly ? { label: "Show all", onPress: onShowAll } : { label: "Notification settings", onPress: () => router.push("/settings/notifications") }}
    />
  );
}
