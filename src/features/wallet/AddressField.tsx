import * as Clipboard from "expo-clipboard";
import { Pressable, TextInput, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { shortAddress } from "@/lib/identity";
import { useKeyboardBar } from "@/components/forms/useKeyboardBar";

type AddressFieldProps = { value: string; onChange: (value: string) => void; valid: boolean; error?: string };

// Where the money goes, in the same box as every other field. Empty, it offers Paste (nobody types 42 characters); with a
// well-formed address it shows the short form and a tick, and the whole address comes back on the review step.
export function AddressField({ value, onChange, valid, error }: AddressFieldProps) {
  const keyboard = useKeyboardBar();
  async function paste() {
    tap();
    const text = (await Clipboard.getStringAsync()).trim();
    if (text) onChange(text);
  }
  return (
    <View className="gap-1.5">
      <Text className="text-small font-medium text-ink-2">Send to</Text>
      <View className={cn("h-12 flex-row items-center gap-2 rounded-sm border bg-glass-2 pl-4 pr-2", error ? "border-down" : "border-glass-line")}>
        {valid ? (
          <>
            <Icon name="check" size={16} className="text-up" />
            <Text className="flex-1 text-input font-medium">{shortAddress(value.trim())}</Text>
          </>
        ) : (
          <View className="min-w-0 flex-1 justify-center">
            {/* iOS sometimes skips drawing the native placeholder, so we draw our own (as TextField does). */}
            {value ? null : (
              <Text pointerEvents="none" className="absolute text-input text-ink-3">
                Base wallet address
              </Text>
            )}
            <TextInput
              value={value}
              onChangeText={onChange}
              accessibilityLabel="Address to send to"
              autoCapitalize="none"
              autoCorrect={false}
              spellCheck={false}
              selectionColor={COLORS.lime}
              inputAccessoryViewID={keyboard.inputAccessoryViewID}
              className="font-sans text-input font-normal text-ink"
            />
            {keyboard.bar}
          </View>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={value ? "Clear address" : "Paste address"}
          onPress={value ? () => onChange("") : paste}
          hitSlop={8}
          className="h-8 items-center justify-center rounded-full px-3 active:bg-glass-3"
        >
          {value ? <Icon name="x" size={16} className="text-ink-2" /> : <Text className="text-control font-semibold text-lime">Paste</Text>}
        </Pressable>
      </View>
      <Text className={cn("text-caption", error ? "text-down" : "text-ink-2")}>{error ?? "On Base only. USDC sent on another network is lost."}</Text>
    </View>
  );
}
