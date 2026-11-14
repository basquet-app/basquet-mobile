import { View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { useFriendsHolding } from "@/services/holders";

const SHOWN = 3;

// Stacked faces and "Leo and 2 friends hold this"; renders nothing when no friend holds the basket.
export function FriendsHolding({ basketId, except, className, textClassName = "text-ink-2" }: { basketId: string; except?: string; className?: string; textClassName?: string }) {
  // except: someone already named nearby, like the basket's maker.
  const friends = useFriendsHolding(basketId).filter((f) => f.handle !== except);
  if (!friends.length) return null;
  const first = friends[0].name.split(" ")[0];
  const others = friends.length - 1;
  const label = others ? `${first} and ${others} ${others === 1 ? "friend" : "friends"} hold this` : `${first} holds this`;
  return (
    <View accessibilityLabel={label} className={cn("flex-row items-center gap-2", className)}>
      <View className="flex-row">
        {friends.slice(0, SHOWN).map((f, i) => (
          <Avatar key={f.handle} name={f.name} src={f.avatar} size="sm" className={i ? "-ml-2 border-2 border-surface" : "border-2 border-surface"} />
        ))}
      </View>
      <Text numberOfLines={1} className={cn("shrink text-small", textClassName)}>
        {label}
      </Text>
    </View>
  );
}
