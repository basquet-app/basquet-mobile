import * as Clipboard from "expo-clipboard";
import { Pressable } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";

const short = (value: string) => (value.length > 16 ? `${value.slice(0, 6)}…${value.slice(-4)}` : value);

// A shortened address, hash or id that copies in full when tapped.
export function CopyValue({ value, what }: { value: string; what: string }) {
  const toast = useToast();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Copy ${what}`}
      onPress={() => (tap(), Clipboard.setStringAsync(value), toast({ kind: "ok", title: `${what} copied` }))}
      className="flex-row items-center gap-1.5 active:opacity-70"
    >
      <Text className="text-control font-semibold tabular-nums">{short(value)}</Text>
      <Icon name="copy" size={15} className="text-ink-3" />
    </Pressable>
  );
}
