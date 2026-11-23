import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { impact } from "@/lib/haptics";
import { useKeyboardBar } from "@/components/forms/useKeyboardBar";

type ComposerProps = {
  placeholder: string;
  onSubmit: (text: string) => void;
  busy?: boolean;
};

// Glass pill input with the round lime send button (Figma Ask composer).
export function Composer({ placeholder, onSubmit, busy }: ComposerProps) {
  const [text, setText] = useState("");
  const canSend = Boolean(text.trim()) && !busy;
  const keyboard = useKeyboardBar();
  const submit = () => {
    if (!canSend) return;
    impact();
    onSubmit(text.trim());
    setText("");
  };
  return (
    <View className="flex-row items-center gap-3 rounded-full border border-glass-line bg-glass py-2 pr-2 pl-5">
      <View className="min-w-0 flex-1 justify-center">
        {/* Drawn ourselves: the native placeholder vanished after the field had been used and cleared. */}
        {text ? null : (
          <Text numberOfLines={1} className="absolute inset-x-0 text-ink-3">
            {placeholder}
          </Text>
        )}
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={submit}
          accessibilityLabel={placeholder}
          selectionColor={COLORS.lime}
          returnKeyType="send"
          inputAccessoryViewID={keyboard.inputAccessoryViewID}
          className="font-sans text-input font-normal text-ink"
        />
        {keyboard.bar}
      </View>
      <Pressable accessibilityLabel="Send" disabled={!canSend} onPress={submit} className={cn("size-10 items-center justify-center rounded-full bg-lime", !canSend && "opacity-45")}>
        <Icon name="arrow-up" size={20} className="text-on-lime" />
      </Pressable>
    </View>
  );
}
