import { useEffect } from "react";
import { View } from "react-native";
import Animated, { ReduceMotion, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";

// A lime dot with a soft ring that keeps pulsing outward, for things that update live.
export function LiveDot() {
  const pulse = useSharedValue(0);
  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 1400, reduceMotion: ReduceMotion.System }), -1, false);
  }, [pulse]);
  const ring = useAnimatedStyle(() => ({ opacity: 0.6 * (1 - pulse.value), transform: [{ scale: 1 + pulse.value * 1.6 }] }));
  return (
    <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" className="size-2 items-center justify-center">
      <Animated.View style={ring} className="absolute size-2 rounded-full bg-lime" />
      <View className="size-2 rounded-full bg-lime" />
    </View>
  );
}
