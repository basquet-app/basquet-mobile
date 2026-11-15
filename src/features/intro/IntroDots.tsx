import { View } from "react-native";
import Animated, { LinearTransition, ReduceMotion } from "react-native-reanimated";
import { cn } from "@/lib/cn";

// Step dots: the current one is a lime pill, and it slides along as you move.
export function IntroDots({ step, count }: { step: number; count: number }) {
  return (
    <View accessibilityLabel={`Step ${step + 1} of ${count}`} className="flex-row justify-center gap-1.5">
      {Array.from({ length: count }, (_, i) => (
        <Animated.View key={i} layout={LinearTransition.duration(220).reduceMotion(ReduceMotion.System)} className={cn("h-1.5 rounded-full", i === step ? "w-5 bg-lime" : "w-1.5 bg-glass-3")} />
      ))}
    </View>
  );
}
