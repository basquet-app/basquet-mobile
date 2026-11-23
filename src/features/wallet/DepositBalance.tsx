import { View } from "react-native";
import { LiveDot } from "@/components/ui/LiveDot";
import { Money } from "@/components/ui/Money";
import { Text } from "@/components/ui/Text";
import { useCash } from "@/services/session";

// What you have now, and that the screen is watching for what you send: the balance updates by itself when USDC lands.
export function DepositBalance() {
  const cash = useCash();
  return (
    <View className="gap-1.5">
      <Text className="text-small text-ink-2">Cash balance</Text>
      <Money value={cash} size="display" />
      <View className="flex-row items-center gap-2">
        <LiveDot />
        <Text className="text-small text-ink-2">Watching for your USDC</Text>
      </View>
    </View>
  );
}
