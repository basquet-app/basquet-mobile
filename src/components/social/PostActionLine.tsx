import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { POST_ACTIONS } from "@/constants/post-actions";
import { cn } from "@/lib/cn";

// The action badge, verb and time, for a post shown where the author is already known.
export function PostActionLine({ action, time }: { action: string; time: string }) {
  const a = POST_ACTIONS[action] ?? POST_ACTIONS.Copied;
  return (
    <View className="flex-row items-center gap-2">
      <View className={cn("size-5 items-center justify-center rounded-full", a.badge)}>
        <Icon name={a.icon} size={10} strokeWidth={3} className={a.badgeInk} />
      </View>
      <Text className={cn("text-small font-semibold", a.ink)}>{action}</Text>
      <Text className="text-small text-ink-3">· {time}</Text>
    </View>
  );
}
