import type { ReactNode } from "react";
import Animated, { Easing, FadeIn, FadeInDown, ReduceMotion, ZoomIn } from "react-native-reanimated";

// Entrances for result screens, kept calm: the icon scales up once with no bounce, then each block fades in a beat after the last.
// Reduce Motion turns both off (reanimated follows the system setting).
export function Pop({ children }: { children: ReactNode }) {
  return <Animated.View entering={ZoomIn.duration(260).easing(Easing.out(Easing.cubic)).reduceMotion(ReduceMotion.System)}>{children}</Animated.View>;
}

export function Rise({ children, step = 1, className }: { children: ReactNode; step?: number; className?: string }) {
  return (
    <Animated.View entering={FadeIn.delay(80 + step * 60).duration(240).reduceMotion(ReduceMotion.System)} className={className}>
      {children}
    </Animated.View>
  );
}

// A block that fades in while sliding up a little, each one a beat after the last. For intro steps.
export function RiseUp({ children, step = 0, className }: { children: ReactNode; step?: number; className?: string }) {
  return (
    <Animated.View entering={FadeInDown.delay(60 + step * 90).duration(380).easing(Easing.out(Easing.cubic)).reduceMotion(ReduceMotion.System)} className={className}>
      {children}
    </Animated.View>
  );
}
