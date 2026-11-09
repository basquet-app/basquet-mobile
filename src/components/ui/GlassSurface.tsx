import { Host, Rectangle } from "@expo/ui/swift-ui";
import { glassEffect, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { View } from "react-native";
import { withUniwind } from "uniwind";
import { cn } from "@/lib/cn";

const StyledHost = withUniwind(Host);
const LIQUID = isLiquidGlassAvailable();

type GlassSurfaceProps = {
  className?: string;
  /** "clear" for small controls, "regular" for bars. */
  variant?: "clear" | "regular";
  /** Circles for icon buttons, capsules for pills and bars, rounded for panels like menus. */
  shape?: "circle" | "capsule" | "rounded";
  /** Colour tint over the glass, e.g. lime for the active tab. */
  tint?: string;
};

// SwiftUI Liquid Glass (Expo UI glassEffect) filling its parent; place it first. Older iOS gets the design-system glass fill.
export function GlassSurface({ className, variant = "regular", shape = "capsule", tint }: GlassSurfaceProps) {
  if (!LIQUID) return <View pointerEvents="none" className={cn("absolute inset-0 border border-glass-line bg-glass-2", shape === "rounded" ? "rounded-lg" : "rounded-full", className)} />;
  return (
    <StyledHost pointerEvents="none" colorScheme="dark" className={cn("absolute inset-0", className)}>
      <Rectangle modifiers={[foregroundStyle("#00000000"), glassEffect(shape === "rounded" ? { glass: { variant, tint }, shape: "roundedRectangle", cornerRadius: 28 } : { glass: { variant, tint }, shape })]} />
    </StyledHost>
  );
}
