import type { ReactNode } from "react";
import Animated, { FadeInDown, ReduceMotion, ZoomIn } from "react-native-reanimated";

// Entrances for result screens: the icon pops in on a spring, then each block rises in a beat after the last.
// Reduce Motion turns both off (reanimated follows the system setting).
export function Pop({ children }: { children: ReactNode }) {
  return <Animated.View entering={ZoomIn.springify().damping(11).stiffness(180).reduceMotion(ReduceMotion.System)}>{children}</Animated.View>;
}

export function Rise({ children, step = 1, className }: { children: ReactNode; step?: number; className?: string }) {
  return (
    <Animated.View entering={FadeInDown.delay(120 + step * 90).duration(360).reduceMotion(ReduceMotion.System)} className={className}>
      {children}
    </Animated.View>
  );
}
