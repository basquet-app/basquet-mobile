import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { impact } from "@/lib/haptics";

type ComposerProps = {
  placeholder: string;
  onSubmit: (text: string) => void;
  busy?: boolean;
};

// Glass pill input with the round lime send button, as on the web.
export function Composer({ placeholder, onSubmit, busy }: ComposerProps) {
  const [text, setText] = useState("");
  const canSend = Boolean(text.trim()) && !busy;
  const submit = () => {
    if (!canSend) return;
    impact();
    onSubmit(text.trim());
    setText("");
  };
  return (
    <View className="flex-row items-center gap-3 rounded-full border border-glass-line bg-glass py-2 pr-2 pl-5">
      <TextInput
        value={text}
        onChangeText={setText}
        onSubmitEditing={submit}
        placeholder={placeholder}
        placeholderTextColor={COLORS.ink3}
        selectionColor={COLORS.lime}
        returnKeyType="send"
        className="min-w-0 flex-1 font-sans text-input font-normal text-ink"
      />
      <Pressable accessibilityLabel="Send" disabled={!canSend} onPress={submit} className={cn("size-10 items-center justify-center rounded-full bg-lime", !canSend && "opacity-45")}>
        <Icon name="arrow-up" size={20} className="text-on-lime" />
      </Pressable>
    </View>
  );
}
