import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { FollowButton } from "@/components/social/FollowButton";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { formatPct } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";
import type { Leader } from "@/types/social";
import { ProfileStats, type ProfileStat } from "./ProfileStats";

type ProfileCardProps = { person: Person; followers: number; rank?: Leader; created: number; held: number };

const count = (n: number) => n.toLocaleString("en-US");

// Ranked investors lead with place and return; everyone else with what they made and hold.
function statsFor({ followers, rank, created, held }: Omit<ProfileCardProps, "person">): ProfileStat[] {
  const reach = { label: "Followers", value: count(followers) };
  if (rank) return [{ label: "Rank", value: `#${rank.rank}` }, { label: "Return", value: formatPct(rank.returnPct), tone: "up" }, reach];
  return [reach, { label: "Created", value: count(created) }, { label: "Holding", value: count(held) }];
}

export function ProfileCard({ person, ...numbers }: ProfileCardProps) {
  return (
    <Glass className="mx-4 gap-4 p-4">
      <View className="flex-row items-center gap-3">
        <Avatar name={person.name} size="xl" />
        <View className="min-w-0 flex-1 gap-0.5">
          <Text numberOfLines={1} className="text-title font-semibold">
            {person.name}
          </Text>
          <Text numberOfLines={1} className="text-control text-ink-2">
            {atHandle(person.handle)}
          </Text>
        </View>
        <FollowButton person={person} size="sm" />
      </View>
      <ProfileStats stats={statsFor(numbers)} />
    </Glass>
  );
}
