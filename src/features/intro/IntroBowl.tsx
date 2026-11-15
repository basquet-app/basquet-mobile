import { useEffect } from "react";
import { View } from "react-native";
import Animated, { Easing, ReduceMotion, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSequence, withSpring, withTiming } from "react-native-reanimated";
import Svg, { Path } from "react-native-svg";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";

const DROP = 120;

// One ball of the logo: falls into the bowl and settles, then keeps bobbing gently.
function Ball({ delay, className }: { delay: number; className: string }) {
  const y = useSharedValue(-DROP);
  const opacity = useSharedValue(0);
  useEffect(() => {
    const bob = withRepeat(withSequence(withTiming(-3, { duration: 1100, easing: Easing.inOut(Easing.sin) }), withTiming(0, { duration: 1100, easing: Easing.inOut(Easing.sin) })), -1);
    opacity.value = withDelay(delay, withTiming(1, { duration: 160, reduceMotion: ReduceMotion.System }));
    y.value = withDelay(delay, withSequence(withSpring(0, { damping: 17, stiffness: 150, reduceMotion: ReduceMotion.System }), withDelay(delay, bob)));
  }, [delay, opacity, y]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value, transform: [{ translateY: y.value }] }));
  return <Animated.View style={style} className={cn("absolute rounded-full", className)} />;
}

// The logo, put together on screen: the bowl fades in and the three balls drop into it, biggest first.
export function IntroBowl() {
  const bowl = useSharedValue(0);
  useEffect(() => {
    bowl.value = withTiming(1, { duration: 320, reduceMotion: ReduceMotion.System });
  }, [bowl]);
  const style = useAnimatedStyle(() => ({ opacity: bowl.value, transform: [{ scale: 0.9 + bowl.value * 0.1 }] }));
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" className="size-24">
      <Animated.View style={style}>
        <Svg width={96} height={96} viewBox="0 0 48 48">
          <Path fill={COLORS.ink} d="M6 22.5h36a18 18 0 0 1-36 0z" />
        </Svg>
      </Animated.View>
      <Ball delay={260} className="left-4 top-4 size-[26px] bg-lime" />
      <Ball delay={400} className="left-11 top-[22px] size-5 bg-ink" />
      <Ball delay={540} className="left-[67px] top-7 size-3.5 bg-ink" />
    </View>
  );
}
