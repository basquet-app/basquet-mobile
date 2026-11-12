import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { LogoMark } from "./LogoMark";

export function Logo() {
  return (
    <View accessibilityRole="image" accessibilityLabel="Basquet" className="flex-row items-center gap-1.5">
      <LogoMark size={28} />
      {/* The tight letter spacing makes iOS measure the word a touch narrow and clip the "t"; the padding gives it room. */}
      <Text className="pr-1 text-logo-md font-bold">basquet</Text>
    </View>
  );
}
