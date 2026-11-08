import { useState } from "react";
import { Pressable, View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { NotificationItem } from "@/components/notifications/NotificationItem";
import { StatusIcon } from "@/components/ui/StatusIcon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { useNotifications } from "@/services/notifications";

const GROUPS = [
  { key: "today", label: "Today" },
  { key: "earlier", label: "Earlier" },
] as const;

export default function NotificationsScreen() {
  const { items, unreadCount, markRead, markAllRead } = useNotifications();
  const [filter, setFilter] = useState("All");
  const visible = filter === "Unread" ? items.filter((n) => n.unread) : items;
  return (
    <Screen header={<AppBar left={<BackButton />} title="Notifications" />} bottom="none" className="gap-5">
      <View className="flex-row items-center justify-between px-4">
        <SegmentedControl options={["All", "Unread"]} value={filter} onChange={setFilter} />
        <Pressable disabled={!unreadCount} onPress={markAllRead} hitSlop={8}>
          <Text className={cn("text-control font-semibold", unreadCount ? "text-ink" : "text-ink-3")}>Mark all read</Text>
        </Pressable>
      </View>
      {visible.length ? (
        GROUPS.map((group) => {
          const list = visible.filter((n) => n.when === group.key);
          return list.length ? (
            <Section key={group.key} title={group.label}>
              <View className="gap-1 px-1">
                {list.map((n) => (
                  <NotificationItem key={n.id} notification={n} onOpen={() => markRead(n.id)} />
                ))}
              </View>
            </Section>
          ) : null;
        })
      ) : (
        <View className="items-center gap-3 px-4 py-14">
          <StatusIcon kind="ok" icon="check" />
          <Text className="text-title font-semibold">You’re all caught up</Text>
          <Text className="text-center text-ink-2">New gifts, buys and price moves will show up here.</Text>
        </View>
      )}
    </Screen>
  );
}
