import { useEffect } from "react";
import Animated, { Easing, ReduceMotion, useAnimatedProps, useReducedMotion, useSharedValue, withDelay, withTiming, ZoomIn } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { COLORS } from "@/constants/theme";
import { success } from "@/lib/haptics";

const AnimatedPath = Animated.createAnimatedComponent(Path);
// The tick's path length in its 24px box, so the stroke can be drawn from nothing to whole.
const LENGTH = 22;
const CIRCLE_MS = 250;
const DRAW_MS = 350;

// The success mark: a lime circle settles in, then the tick draws itself, and one success haptic lands as it finishes.
export function CheckDraw() {
  const still = useReducedMotion();
  const offset = useSharedValue(still ? 0 : LENGTH);
  useEffect(() => {
    offset.set(withDelay(CIRCLE_MS, withTiming(0, { duration: DRAW_MS, easing: Easing.bezier(0.65, 0, 0.35, 1) })));
    const timer = setTimeout(success, still ? 0 : CIRCLE_MS + DRAW_MS);
    return () => clearTimeout(timer);
  }, [offset, still]);
  const stroke = useAnimatedProps(() => ({ strokeDashoffset: offset.value }));
  return (
    <Animated.View entering={ZoomIn.duration(CIRCLE_MS).easing(Easing.out(Easing.cubic)).reduceMotion(ReduceMotion.System)} className="size-18 items-center justify-center rounded-full bg-lime">
      <Svg width={32} height={32} viewBox="0 0 24 24">
        <AnimatedPath d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={COLORS.onLime} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={LENGTH} animatedProps={stroke} />
      </Svg>
    </Animated.View>
  );
}
