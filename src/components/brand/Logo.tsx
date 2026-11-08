import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { LogoMark } from "./LogoMark";

export function Logo() {
  return (
    <View accessibilityRole="image" accessibilityLabel="Basquet" className="flex-row items-center gap-1.5">
      <LogoMark size={28} />
      <Text className="text-logo-md font-bold">basquet</Text>
    </View>
  );
}
