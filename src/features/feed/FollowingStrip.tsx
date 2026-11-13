import { Pressable, ScrollView, View } from "react-native";
import { Avatar } from "@/components/ui/Avatar";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { Person } from "@/types/person";

type FollowingStripProps = { people: Person[]; selected: string | null; onSelect: (handle: string | null) => void };

// People you follow as big faces; tap one to see only their posts, tap again to see everyone.
export function FollowingStrip({ people, selected, onSelect }: FollowingStripProps) {
  if (!people.length) return null;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-4 px-4">
      {people.map((p) => {
        const on = selected === p.handle;
        return (
          <Pressable
            key={p.handle}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            onPress={() => {
              tap();
              onSelect(on ? null : p.handle);
            }}
            className={cn("items-center gap-1.5", selected && !on && "opacity-50")}
          >
            <View className={cn("rounded-full border-2 p-0.5", on ? "border-lime" : "border-transparent")}>
              <Avatar name={p.name} src={p.avatar} size="xl" />
            </View>
            <Text numberOfLines={1} className={cn("w-16 text-center text-caption", on ? "font-semibold text-ink" : "text-ink-2")}>
              {p.name.split(" ")[0]}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
