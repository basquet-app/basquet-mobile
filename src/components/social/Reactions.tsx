import { useState } from "react";
import { Pressable, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { MORE_REACTIONS, REACTION_OPTIONS, type ReactionOption } from "@/constants/reactions";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { toggleReaction } from "@/lib/reactions";
import type { Reaction } from "@/types/social";

// The web Reactions row: your reactions in lime, others in glass, and the smile-plus picker.
export function Reactions({ initial }: { initial: Reaction[] }) {
  const [list, setList] = useState(initial);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const react = (r: ReactionOption) => {
    tap();
    setList((l) => toggleReaction(l, r.emoji, r.label));
    setOpen(false);
    setMore(false);
  };
  const emoji = (r: ReactionOption) => (
    <Pressable key={r.emoji} accessibilityLabel={r.label} onPress={() => react(r)} className="size-9 items-center justify-center rounded-full active:bg-glass-3">
      <Text className="text-lead">{r.emoji}</Text>
    </Pressable>
  );
  return (
    <View className="gap-2">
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
        <Pressable accessibilityLabel="Add reaction" onPress={() => setOpen((o) => !o)} className="h-8 w-10 items-center justify-center rounded-full border border-glass-line bg-glass-2">
          <Icon name="smile-plus" size={18} className="text-ink-2" />
        </Pressable>
      </View>
      {open ? (
        <View className={cn("self-start bg-surface-2 p-1.5", more ? "rounded-lg" : "rounded-full")}>
          <View className="flex-row gap-0.5">
            {REACTION_OPTIONS.map(emoji)}
            <Pressable accessibilityLabel={more ? "Fewer reactions" : "More reactions"} onPress={() => setMore((m) => !m)} className="size-9 items-center justify-center rounded-full active:bg-glass-3">
              <Icon name={more ? "minus" : "plus"} size={18} className="text-ink-2" />
            </Pressable>
          </View>
          {more ? <View className="w-80 flex-row flex-wrap gap-0.5 pt-1">{MORE_REACTIONS.map(emoji)}</View> : null}
        </View>
      ) : null}
    </View>
  );
}
