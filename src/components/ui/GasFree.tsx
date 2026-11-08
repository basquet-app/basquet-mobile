import { View } from "react-native";
import { Icon } from "./Icon";
import { Text } from "./Text";

// Basquet covers gas, so the fee reads "Gas-free" with a lightning bolt.
export function GasFree() {
  return (
    <View className="flex-row items-center gap-1">
      <Icon name="zap" size={14} />
      <Text className="text-control font-semibold">Gas-free</Text>
    </View>
  );
}
