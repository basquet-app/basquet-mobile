import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";

const STEPS = ["Copy your address", "In your wallet or exchange, send USDC on the Base network", "It shows in your cash balance in about a minute"];

// How a transfer works, in three lines, with the one thing that can go wrong said plainly at the end.
export function DepositSteps() {
  return (
    <View className="gap-3 px-1">
      {STEPS.map((step, i) => (
        <View key={step} className="flex-row items-center gap-3">
          <View className="size-6 items-center justify-center rounded-full bg-glass-3">
            <Text className="text-caption font-semibold">{i + 1}</Text>
          </View>
          <Text className="min-w-0 flex-1 text-small text-ink-2">{step}</Text>
        </View>
      ))}
      <View className="flex-row items-center gap-3">
        <View className="size-6 items-center justify-center">
          <Icon name="alert" size={16} className="text-down" />
        </View>
        <Text className="min-w-0 flex-1 text-small text-ink-2">Only USDC on Base. Other tokens or networks can be lost.</Text>
      </View>
    </View>
  );
}
