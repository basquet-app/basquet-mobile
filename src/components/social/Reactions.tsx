import { useRouter } from "expo-router";
import { useRef, useState, type ComponentRef } from "react";
import { Pressable, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { ReactionOption } from "@/constants/reactions";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { toggleReaction } from "@/lib/reactions";
import { useIsGuest } from "@/features/auth/guest";
import { saveReaction } from "@/services/reactions";
import type { Reaction } from "@/types/social";
import { ReactionPicker } from "./ReactionPicker";

// The web Reactions row: your reactions in lime, others in glass, and the smile-plus button that opens a floating picker.
// A tap shows at once and is saved; if saving fails the row goes back to how it was. Signed out, it asks you to sign in.
export function Reactions({ postId, initial }: { postId: string; initial: Reaction[] }) {
  const router = useRouter();
  const guest = useIsGuest();
  const [list, setList] = useState(initial);
  const [anchor, setAnchor] = useState<{ top: number; bottom: number } | null>(null);
  const button = useRef<ComponentRef<typeof View>>(null);
  const react = (r: ReactionOption) => {
    tap();
    setAnchor(null);
    if (guest) return router.push("/sign-in");
    const before = list;
    const on = !list.find((x) => x.emoji === r.emoji)?.mine;
    setList(toggleReaction(list, r.emoji, r.label));
    saveReaction(postId, r.emoji, on).catch(() => setList(before));
  };
  const openPicker = () => {
    tap();
    button.current?.measureInWindow((_x, y, _w, h) => setAnchor({ top: y, bottom: y + h }));
  };
  return (
    <View className="flex-row flex-wrap items-center gap-2">
      {list.map((r) => (
        <Pressable
          key={r.emoji}
          accessibilityLabel={`${r.label}, ${r.count}`}
          onPress={() => react(r)}
          className={cn("h-7 flex-row items-center gap-1.5 rounded-full px-2.5 active:scale-97", r.mine ? "bg-lime" : "bg-glass")}
        >
          <Text className="text-small">{r.emoji}</Text>
          <Text className={cn("text-small font-semibold", r.mine ? "text-on-lime" : "text-ink-2")}>{r.count}</Text>
        </Pressable>
      ))}
      <Pressable ref={button} accessibilityLabel="Add reaction" onPress={openPicker} className="h-8 w-10 items-center justify-center rounded-full border border-glass-line bg-glass-2">
        <Icon name="smile-plus" size={18} className="text-ink-2" />
      </Pressable>
      <ReactionPicker anchor={anchor} onPick={react} onClose={() => setAnchor(null)} />
    </View>
  );
}
