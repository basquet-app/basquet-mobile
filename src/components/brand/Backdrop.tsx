import { View } from "react-native";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import { cn } from "@/lib/cn";

// The design-system ground: a faint smoky light from the top-left and a fainter lime ember from the right.
export function Backdrop({ className = "h-2/3" }: { className?: string }) {
  return (
    <View pointerEvents="none" className={cn("absolute inset-x-0 top-0", className)}>
      <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <Defs>
          <RadialGradient id="smoke" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="70">
            <Stop offset="0" stopColor="#2f302a" stopOpacity="1" />
            <Stop offset="1" stopColor="#2f302a" stopOpacity="0" />
          </RadialGradient>
          <RadialGradient id="ember" gradientUnits="userSpaceOnUse" cx="100" cy="55" r="42">
            <Stop offset="0" stopColor="#232a0e" stopOpacity="0.7" />
            <Stop offset="1" stopColor="#232a0e" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100" height="100" fill="url(#smoke)" />
        <Rect x="0" y="0" width="100" height="100" fill="url(#ember)" />
      </Svg>
    </View>
  );
}
