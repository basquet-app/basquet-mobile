import { useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, PanResponder, View, type LayoutChangeEvent } from "react-native";
import Animated, { interpolate, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { impact, success } from "@/lib/haptics";
import { Icon } from "./Icon";
import { Text } from "./Text";

const KNOB = 48;
const PAD = 4;
// How far along the track counts as a confirm.
const THRESHOLD = 0.85;

const TONES = {
  primary: { track: "bg-lime", text: "text-on-lime", knob: "bg-on-lime", arrow: "text-lime", spinner: COLORS.lime },
  danger: { track: "bg-down", text: "text-on-lime", knob: "bg-on-lime", arrow: "text-down", spinner: COLORS.down },
};
const OFF = { track: "bg-glass-2", text: "text-ink-3", knob: "bg-glass-3", arrow: "text-ink-3", spinner: COLORS.ink3 };

type SwipeButtonProps = {
  /** e.g. "Swipe to buy $25". */
  label: string;
  onConfirm: () => void;
  tone?: keyof typeof TONES;
  disabled?: boolean;
  loading?: boolean;
};

// Slide-to-confirm for steps that move money (buy, sell, gift, add funds): drag the knob to the end to go.
export function SwipeButton({ label, onConfirm, tone = "primary", disabled, loading }: SwipeButtonProps) {
  const [width, setWidth] = useState(0);
  const x = useSharedValue(0);
  const max = Math.max(0, width - KNOB - PAD * 2);
  const t = disabled ? OFF : TONES[tone];
  // The responder is created once, so it reads the latest values from here.
  const live = useRef({ max, active: false, onConfirm });
  useEffect(() => {
    live.current = { max, active: !disabled && !loading && max > 0, onConfirm };
  });

  // Slide back once the action finishes or the amount changes.
  useEffect(() => {
    if (!loading) x.value = withSpring(0);
  }, [loading, label, x]);

  const responder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => live.current.active,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => impact(),
        onPanResponderMove: (_, g) => {
          x.value = Math.min(Math.max(g.dx, 0), live.current.max);
        },
        onPanResponderRelease: () => {
          const { max: end, onConfirm: confirm } = live.current;
          if (x.value >= end * THRESHOLD) {
            x.value = withTiming(end, { duration: 120 });
            success();
            confirm();
          } else {
            x.value = withSpring(0);
          }
        },
        onPanResponderTerminate: () => {
          x.value = withSpring(0);
        },
      }),
    [x],
  );

  // Animated values can't be class names, so the knob position and label fade are animated styles.
  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const fade = useAnimatedStyle(() => ({ opacity: max ? interpolate(x.value, [0, max * 0.6], [1, 0], "clamp") : 1 }));

  return (
    <View
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading }}
      accessibilityActions={[{ name: "activate" }]}
      onAccessibilityAction={() => !disabled && !loading && onConfirm()}
      onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
      className={cn("h-14 justify-center rounded-full p-1", t.track)}
    >
      <Animated.View style={fade} pointerEvents="none" className="absolute inset-0 items-center justify-center pl-12">
        <Text className={cn("text-lead font-semibold", t.text)}>{label}</Text>
      </Animated.View>
      <Animated.View {...responder.panHandlers} style={knob} className={cn("size-12 items-center justify-center rounded-full", t.knob)}>
        {loading ? <ActivityIndicator color={t.spinner} /> : <Icon name="chevron-right" size={22} strokeWidth={2} className={t.arrow} />}
      </Animated.View>
    </View>
  );
}
