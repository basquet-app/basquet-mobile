import { View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";

// Simple profile header: avatar, name, and one quiet line with your handle and when you joined.
export function ProfileHead({ me }: { me: Person }) {
  return (
    <View className="flex-row items-center gap-4">
      <Avatar name={me.name} src={me.avatar} size="xl" />
      <View className="min-w-0 flex-1 gap-0.5">
        <Text className="text-title font-semibold">{me.name}</Text>
        <Text className="text-small text-ink-2">
          {atHandle(me.handle)} · Joined Nov 2026
        </Text>
      </View>
    </View>
  );
}
