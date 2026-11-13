import * as Clipboard from "expo-clipboard";
import { TextInput, View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

type AddressFieldProps = { value: string; onChange: (value: string) => void; valid: boolean; error?: string };

// Where the money goes: a card like the payment-method rows, with Paste (nobody types 42 characters) and a "Base" tick once
// the address is well formed. The warning under it is always there, because the wrong network is the usual way money is lost.
export function AddressField({ value, onChange, valid, error }: AddressFieldProps) {
  async function paste() {
    tap();
    const text = (await Clipboard.getStringAsync()).trim();
    if (text) onChange(text);
  }
  return (
    <View className="gap-2">
      <View className={cn("w-full overflow-hidden rounded-md border bg-glass", error ? "border-down" : "border-glass-line")}>
        <View className="flex-row items-center justify-between gap-3 px-4 pt-3">
          <Text className="text-small font-medium text-ink-2">Send to</Text>
          {valid ? <Tag tone="up" icon="check">Base address</Tag> : null}
        </View>
        <View className="min-h-15 flex-row items-center gap-3 px-4 pb-3 pt-1.5">
          <View className="size-10 items-center justify-center rounded-full border border-glass-line bg-glass-2">
            <Icon name="wallet" />
          </View>
          <View className="min-w-0 flex-1 justify-center">
            {/* iOS sometimes skips drawing the native placeholder, so we draw our own (as TextField does). */}
            {value ? null : (
              <Text pointerEvents="none" className="absolute text-input text-ink-3">
                Wallet or exchange address
              </Text>
            )}
            <TextInput
              value={value}
              onChangeText={onChange}
              accessibilityLabel="Address to send to"
              autoCapitalize="none"
              autoCorrect={false}
              spellCheck={false}
              multiline
              selectionColor={COLORS.lime}
              className="font-sans text-input font-normal text-ink"
            />
          </View>
          {value ? (
            <Button variant="ghost" size="sm" icon="x" label="Clear address" onPress={() => onChange("")} />
          ) : (
            <Button variant="tertiary" size="sm" onPress={paste}>
              Paste
            </Button>
          )}
        </View>
      </View>
      <Text className={cn("px-1 text-caption", error ? "text-down" : "text-ink-2")}>{error ?? "Only a Base address can receive this. USDC sent on another network is lost."}</Text>
    </View>
  );
}
