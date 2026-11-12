import { Fragment } from "react";
import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { FollowButton } from "@/components/social/FollowButton";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { formatPct } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { useCurrentUser } from "@/services/session";
import type { Person } from "@/types/person";
import type { Leader } from "@/types/social";
import { ProfileStat } from "./ProfileStat";

type ProfileCardProps = { person: Person; rank?: Leader; stats: { label: string; value: number }[] };

// Photo beside the name and chips, inset stats, then Follow across the bottom.
export function ProfileCard({ person, rank, stats }: ProfileCardProps) {
  const me = useCurrentUser();
  return (
    <Glass className="mx-4 gap-4 p-5">
      <View className="flex-row items-center gap-4">
        <Avatar name={person.name} src={person.avatar} size="2xl" />
        <View className="min-w-0 flex-1 gap-2">
          <View>
            <Text numberOfLines={1} className="text-title font-semibold">
              {person.name}
            </Text>
            <Text numberOfLines={1} className="text-control text-ink-2">
              {atHandle(person.handle)}
            </Text>
          </View>
          {rank ? (
            <View className="flex-row gap-2">
              <Tag tone="up" icon="trophy">{`#${rank.rank}`}</Tag>
              <Tag tone="up">{formatPct(rank.returnPct)}</Tag>
            </View>
          ) : null}
        </View>
      </View>
      <View className="flex-row items-center rounded-sm bg-glass-2">
        {stats.map((s, i) => (
          <Fragment key={s.label}>
            {i > 0 ? <View className="h-7 w-px bg-glass-3" /> : null}
            <ProfileStat label={s.label} value={s.value.toLocaleString("en-US")} />
          </Fragment>
        ))}
      </View>
      {person.handle === me.handle ? null : <FollowButton person={person} size="md" className="w-full" />}
    </Glass>
  );
}
