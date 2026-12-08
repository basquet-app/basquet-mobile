import { TextInput, View } from "react-native";
import { Chip } from "@/components/ui/Chip";
import { Text } from "@/components/ui/Text";
import { COLORS } from "@/constants/theme";
import { amountHint, sanitizeAmount } from "@/lib/amount";
import { cn } from "@/lib/cn";
import { useKeyboardBar } from "@/components/forms/useKeyboardBar";

type AmountInputProps = {
  value: string;
  onChange: (value: string) => void;
  quick?: number[];
  balance?: number;
  min?: number;
  note?: string;
  showAvailable?: boolean;
  /** White instead of lime for the picked quick amount, next to a red Sell. */
  neutral?: boolean;
  side?: "Buy" | "Sell";
  /** Adds a "Max" quick amount that fills in this figure (everything you can send or sell). */
  max?: number;
  /** See amountHint: the screen shows the shortfall itself. */
  quietOverBalance?: boolean;
};

// The web AmountInput: big dollar figure you type into, quick amounts, and a hint or error.
export function AmountInput({ value, onChange, quick = [5, 25, 100], balance, min, note, showAvailable, neutral, side, max, quietOverBalance }: AmountInputProps) {
  const hint = amountHint({ value, balance, min, note, side, showAvailable, quietOverBalance });
  const n = parseFloat(value) || 0;
  const keyboard = useKeyboardBar();
  return (
    <View className="w-full items-center gap-4 pt-2 pb-1">
      {keyboard.bar}
      <Text className="text-small font-medium text-ink-2">Amount</Text>
      <View className="flex-row items-baseline justify-center">
        <Text className="text-amount font-semibold text-ink-2">$</Text>
        {/* iOS doesn't resize a TextInput when its value is set from code (a $250 chip showed "$25"), so a hidden copy of the text sets the width: exactly the digits, which keeps "$5" centred over the chips. */}
        <View>
          <Text aria-hidden className="font-sans text-amount font-semibold opacity-0">{value || "0"}</Text>
          <TextInput
            value={value}
            onChangeText={(t) => onChange(sanitizeAmount(t))}
            keyboardType="decimal-pad"
            inputAccessoryViewID={keyboard.inputAccessoryViewID}
            placeholder="0"
            placeholderTextColor={COLORS.ink3}
            selectionColor={COLORS.lime}
            className="absolute inset-0 font-sans text-amount font-semibold text-ink"
          />
        </View>
      </View>
      <View className="flex-row flex-wrap justify-center gap-2">
        {quick.map((q) => (
          <Chip key={q} selected={n === q} neutral={neutral} onPress={() => onChange(String(q))}>
            {`$${q}`}
          </Chip>
        ))}
        {max != null ? (
          <Chip disabled={max <= 0} selected={max > 0 && n === max} neutral={neutral} onPress={() => onChange(max.toFixed(2))}>
            Max
          </Chip>
        ) : null}
      </View>
      {hint ? <Text className={cn("text-center text-small", hint.error ? "text-down" : "text-ink-2")}>{hint.text}</Text> : null}
    </View>
  );
}
