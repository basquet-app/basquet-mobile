import { View } from "react-native";
import { FollowButton } from "@/components/social/FollowButton";
import { Avatar } from "@/components/ui/Avatar";
import { StyledImage } from "@/components/ui/StyledImage";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { formatPct } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { avatarFor } from "@/services/media";
import type { Person } from "@/types/person";
import type { Leader } from "@/types/social";
import { ProfileStat, type ProfileStatData } from "./ProfileStat";

type ProfileCardProps = { person: Person; followers: number; rank?: Leader; held: number };

// Photo-led hero: stats flank the portrait, over a blurred wash of the same photo.
export function ProfileCard({ person, followers, rank, held }: ProfileCardProps) {
  const photo = avatarFor(person.name);
  const right: ProfileStatData = rank
    ? { label: "return", value: formatPct(rank.returnPct), tone: "up" }
    : { label: "holding", value: held.toLocaleString("en-US") };
  return (
    <View className="mx-4 overflow-hidden rounded-lg border border-glass-line bg-surface">
      {photo ? <StyledImage source={photo} blurRadius={50} contentFit="cover" className="absolute inset-0 opacity-30" /> : null}
      <View className="items-center gap-4 p-5">
        <View className="w-full flex-row items-center">
          <ProfileStat label="followers" value={followers.toLocaleString("en-US")} />
          <View className="rounded-full border border-glass-3 p-1">
            <Avatar name={person.name} size="3xl" />
          </View>
          <ProfileStat {...right} />
        </View>
        <View className="items-center gap-1.5">
          <Text numberOfLines={1} className="text-heading font-semibold">
            {person.name}
          </Text>
          <View className="flex-row items-center gap-2">
            <Tag>{atHandle(person.handle)}</Tag>
            {rank ? <Tag tone="up" icon="trophy">{`#${rank.rank}`}</Tag> : null}
          </View>
        </View>
        <FollowButton person={person} size="md" className="w-full" />
      </View>
    </View>
  );
}
