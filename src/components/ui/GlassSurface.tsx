import { GlassView, isLiquidGlassAvailable } from "expo-glass-effect";
import { View } from "react-native";
import { withUniwind } from "uniwind";
import { cn } from "@/lib/cn";

const StyledGlass = withUniwind(GlassView);
const LIQUID = isLiquidGlassAvailable();

type GlassSurfaceProps = {
  className?: string;
  /** "clear" for small controls over busy content, "regular" for bars. */
  variant?: "clear" | "regular";
  interactive?: boolean;
  /** Solid colour tint, e.g. the lime active tab. */
  tint?: string;
};

// iOS 26 Liquid Glass fill for a control (place it first, absolutely filling its parent); older iOS gets the design-system glass fill.
export function GlassSurface({ className, variant = "clear", interactive, tint }: GlassSurfaceProps) {
  // The design-system fill always sits underneath: Liquid Glass alone is invisible over the flat black canvas.
  const base = cn("absolute inset-0 rounded-full border border-glass-line", variant === "regular" ? "bg-glass-strong" : "bg-glass-2", className);
  if (!LIQUID) return <View pointerEvents="none" className={base} />;
  return (
    <View pointerEvents="none" className={base}>
      <StyledGlass glassEffectStyle={variant} isInteractive={interactive} tintColor={tint} colorScheme="dark" className="absolute inset-0 rounded-full" />
    </View>
  );
}
