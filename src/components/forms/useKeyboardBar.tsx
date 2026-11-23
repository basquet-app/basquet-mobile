import { useId } from "react";
import { InputAccessoryView, Keyboard, Platform, Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";

// iOS: a bar above the keyboard with Close (hides it) and Done (runs the field's own action when it has one, otherwise hides).
// Number and amount pads have no return key, so without this there's no way to put the keyboard away.
export function useKeyboardBar(onDone?: () => void) {
  const id = useId();
  if (Platform.OS !== "ios") return { inputAccessoryViewID: undefined, bar: null };
  const done = () => {
    Keyboard.dismiss();
    onDone?.();
  };
  const bar = (
    <InputAccessoryView nativeID={id}>
      <View className="flex-row items-center justify-between border-t border-glass-line bg-canvas px-4 py-2.5">
        <Pressable accessibilityRole="button" accessibilityLabel="Close keyboard" hitSlop={10} onPress={() => Keyboard.dismiss()}>
          <Text className="text-control text-ink-2">Close</Text>
        </Pressable>
        <Pressable accessibilityRole="button" hitSlop={10} onPress={done}>
          <Text className="text-control font-semibold text-lime">Done</Text>
        </Pressable>
      </View>
    </InputAccessoryView>
  );
  return { inputAccessoryViewID: id, bar };
}
