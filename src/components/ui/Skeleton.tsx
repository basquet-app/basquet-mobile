import { useEffect, type ReactNode } from "react";
import { View } from "react-native";
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { cn } from "@/lib/cn";

// Each text size as [its line height, a bar about as tall as its letters], so a skeleton line takes the same room as the text.
const LINES = {
  "display-xl": ["h-12", "h-9"],
  page: ["h-10", "h-7"],
  heading: ["h-8.5", "h-6"],
  status: ["h-8", "h-5.5"],
  title: ["h-6.5", "h-4.5"],
  section: ["h-6", "h-4"],
  lead: ["h-6", "h-3.5"],
  body: ["h-5.5", "h-3.5"],
  control: ["h-5", "h-3"],
  small: ["h-4.5", "h-3"],
  caption: ["h-4", "h-2.5"],
} as const;

export type SkeletonLine = keyof typeof LINES;

type SkeletonProps = {
  className?: string;
  /** Stands in for one line of text at this size; className then sizes the line, e.g. its width. */
  line?: SkeletonLine;
};

// The web Skeleton: a glass block with a gentle pulse, held still when Reduce Motion is on.
export function Skeleton({ className, line }: SkeletonProps) {
  const still = useReducedMotion();
  const fade = useSharedValue(1);
  useEffect(() => {
    if (!still) fade.value = withRepeat(withTiming(0.5, { duration: 900 }), -1, true);
    return () => cancelAnimation(fade);
  }, [fade, still]);
  const pulse = useAnimatedStyle(() => ({ opacity: fade.value }));
  if (line)
    return (
      <View className={cn("justify-center", LINES[line][0], className)}>
        <Animated.View style={pulse} className={cn("w-full rounded-full bg-glass-2", LINES[line][1])} />
      </View>
    );
  return <Animated.View style={pulse} className={cn("rounded-lg bg-glass-2", className)} />;
}

// The root of a loading layout: one "Loading" for screen readers instead of a pile of empty blocks.
export function SkeletonGroup({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <View accessible accessibilityRole="progressbar" accessibilityLabel="Loading" className={className}>
      {children}
    </View>
  );
}
