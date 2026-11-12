import { Pressable, View } from "react-native";
import { useRouter } from "expo-router";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { atHandle } from "@/lib/identity";
import type { Person } from "@/types/person";

// People you've gifted before; tap one to start a gift already addressed to them.
export function SendAgain({ people }: { people: Person[] }) {
  const router = useRouter();
  if (!people.length) return null;
  return (
    <View className="gap-4 px-4">
      <Text className="text-section font-semibold">Send again</Text>
      <View className="-ml-3 flex-row flex-wrap gap-4">
        <Pressable onPress={() => router.push("/gift")} className="w-16 items-center gap-1.5">
          <View className="size-10 items-center justify-center rounded-full border border-dashed border-ink-3">
            <Icon name="plus" size={18} className="text-ink-2" />
          </View>
          <Text className="text-small text-ink-2">New</Text>
        </Pressable>
        {people.map((p) => (
          <Pressable key={p.handle} onPress={() => router.push({ pathname: "/gift", params: { to: atHandle(p.handle) } })} className="w-16 items-center gap-1.5">
            <Avatar name={p.name} src={p.avatar} size="lg" />
            <Text numberOfLines={1} className="w-full text-center text-small text-ink-2">
              {p.name.split(" ")[0]}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
