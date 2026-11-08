import { useState } from "react";
import { Pressable, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { REACTION_OPTIONS } from "@/constants/reactions";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { toggleReaction } from "@/lib/reactions";
import type { Reaction } from "@/types/social";

// Emoji counts you can tap to add or remove; + opens a quick row of more.
export function ReactionBar({ initial }: { initial: Reaction[] }) {
  const [list, setList] = useState(initial);
  const [picking, setPicking] = useState(false);
  const toggle = (emoji: string, label: string) => {
    tap();
    setList((l) => toggleReaction(l, emoji, label));
    setPicking(false);
  };
  return (
    <View className="gap-2">
      <View className="flex-row flex-wrap gap-2">
        {list.map((r) => (
          <Pressable key={r.emoji} onPress={() => toggle(r.emoji, r.label)} className={cn("h-8 flex-row items-center gap-1.5 rounded-full px-3", r.mine ? "bg-up-soft" : "bg-glass-2")}>
            <Text className="text-control">{r.emoji}</Text>
            <Text className={cn("text-small font-semibold", r.mine ? "text-lime" : "text-ink-2")}>{r.count}</Text>
          </Pressable>
        ))}
        <Pressable accessibilityLabel="Add reaction" onPress={() => setPicking((p) => !p)} className="h-8 w-10 items-center justify-center rounded-full bg-glass-2">
          <Icon name="smile-plus" size={16} className="text-ink-2" />
        </Pressable>
      </View>
      {picking ? (
        <View className="flex-row gap-1 self-start rounded-full bg-surface-2 p-1">
          {REACTION_OPTIONS.map((o) => (
            <Pressable key={o.emoji} accessibilityLabel={o.label} onPress={() => toggle(o.emoji, o.label)} className="size-10 items-center justify-center rounded-full active:bg-glass-2">
              <Text className="text-title">{o.emoji}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
    </View>
  );
}
