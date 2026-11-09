import { useState } from "react";
import { Modal, Pressable, View, useWindowDimensions } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { MORE_REACTIONS, REACTION_OPTIONS, type ReactionOption } from "@/constants/reactions";
import { cn } from "@/lib/cn";

// Room the full grid needs above the button; below this we open downward instead.
const ROOM_ABOVE = 240;
const GAP = 8;

type ReactionPickerProps = {
  /** The add button's top and bottom on screen; null when closed. */
  anchor: { top: number; bottom: number } | null;
  onPick: (reaction: ReactionOption) => void;
  onClose: () => void;
};

// A floating tapback over the post (like iMessage), so opening it never resizes the card or scrolls the page.
export function ReactionPicker({ anchor, onPick, onClose }: ReactionPickerProps) {
  const { height } = useWindowDimensions();
  const [more, setMore] = useState(false);
  const close = () => {
    setMore(false);
    onClose();
  };
  const pick = (r: ReactionOption) => {
    setMore(false);
    onPick(r);
  };
  const above = anchor ? anchor.top > ROOM_ABOVE : true;
  // Position comes from the measured button, so it can't be a static class.
  const place = anchor ? (above ? { bottom: height - anchor.top + GAP } : { top: anchor.bottom + GAP }) : undefined;
  const emoji = (r: ReactionOption) => (
    <Pressable key={r.emoji} accessibilityLabel={r.label} onPress={() => pick(r)} className="size-10 items-center justify-center rounded-full active:bg-glass-3">
      <Text className="text-title">{r.emoji}</Text>
    </Pressable>
  );
  return (
    <Modal transparent visible={anchor != null} animationType="fade" onRequestClose={close}>
      <Pressable accessibilityLabel="Close reactions" className="flex-1" onPress={close}>
        <Pressable onPress={() => {}} style={place} className={cn("absolute left-4 border border-glass-line bg-surface-2 p-1.5 shadow-lg", more ? "rounded-lg" : "rounded-full")}>
          <View className="flex-row gap-0.5">
            {REACTION_OPTIONS.map(emoji)}
            <Pressable accessibilityLabel={more ? "Fewer reactions" : "More reactions"} onPress={() => setMore((m) => !m)} className="size-10 items-center justify-center rounded-full active:bg-glass-3">
              <Icon name={more ? "minus" : "plus"} size={18} className="text-ink-2" />
            </Pressable>
          </View>
          {more ? <View className="w-80 flex-row flex-wrap gap-0.5 pt-1">{MORE_REACTIONS.map(emoji)}</View> : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
