import { Linking, Pressable, View } from "react-native";
import { FollowButton } from "@/components/social/FollowButton";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { formatPct } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { useCurrentUser } from "@/services/session";
import type { Person } from "@/types/person";
import type { Leader } from "@/types/social";

type ProfileCardProps = { person: Person; xHandle?: string | null; rank?: Leader; stats: { label: string; value: number }[] };

// The profile header on the backdrop, no box: a big photo with Follow beside it, the name and handle (and their X account, which
// opens X), and the counts in one quiet line.
export function ProfileCard({ person, xHandle, rank, stats }: ProfileCardProps) {
  const me = useCurrentUser();
  return (
    <View className="gap-4 px-4">
      <View className="flex-row items-end justify-between">
        <View className="rounded-full border-2 border-lime p-1">
          <Avatar name={person.name} src={person.avatar} size="xl" />
        </View>
        {person.handle === me.handle ? null : <FollowButton person={person} size="md" className="px-6" />}
      </View>
      <View className="gap-1">
        <Text numberOfLines={1} className="text-page font-semibold">
          {person.name}
        </Text>
        <View className="flex-row flex-wrap items-center gap-x-3 gap-y-1">
          <Text numberOfLines={1} className="text-control text-ink-2">
            {atHandle(person.handle)}
          </Text>
          {xHandle ? (
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`${atHandle(xHandle)} on X`}
              onPress={() => Linking.openURL(`https://x.com/${encodeURIComponent(xHandle)}`)}
              hitSlop={6}
              className="flex-row items-center gap-1.5 rounded-full border border-glass-line bg-glass-2 px-2.5 py-1 active:opacity-70"
            >
              <Icon name="x-logo" size={12} className="text-ink" />
              <Text className="text-small font-semibold">{xHandle}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
      <View className="flex-row flex-wrap items-center gap-x-4 gap-y-2">
        {stats.map((s) => (
          <Text key={s.label} accessibilityLabel={`${s.value} ${s.label}`} className="text-control text-ink-2">
            <Text className="text-control font-semibold text-ink tabular-nums">{s.value.toLocaleString("en-US")}</Text> {s.label}
          </Text>
        ))}
        {rank ? (
          <View className="flex-row gap-2">
            <Tag tone="up" icon="trophy">{`#${rank.rank}`}</Tag>
            <Tag tone="up">{formatPct(rank.returnPct)}</Tag>
          </View>
        ) : null}
      </View>
    </View>
  );
}
