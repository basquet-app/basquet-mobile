import { useEffect, useState } from "react";
import { ActivityIndicator, View, type GestureResponderEvent, type LayoutChangeEvent } from "react-native";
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
  const active = !disabled && !loading && max > 0;
  const startX = useSharedValue(0);

  // Slide back once the action finishes or the amount changes.
  useEffect(() => {
    if (!loading) x.set(withSpring(0));
  }, [loading, label, x]);

  const grant = (e: GestureResponderEvent) => {
    startX.set(e.nativeEvent.pageX);
    impact();
  };
  const move = (e: GestureResponderEvent) => x.set(Math.min(Math.max(e.nativeEvent.pageX - startX.get(), 0), max));
  const release = () => {
    if (x.get() >= max * THRESHOLD) {
      x.set(withTiming(max, { duration: 120 }));
      success();
      onConfirm();
    } else {
      x.set(withSpring(0));
    }
  };

  // Animated values can't be class names, so the knob position and label fade are animated styles.
  const knob = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  const fade = useAnimatedStyle(() => ({ opacity: max ? interpolate(x.value, [0, max * 0.6], [1, 0], "clamp") : 1 }));
  // A darker trail behind the knob shows how far you've dragged.
  const trail = useAnimatedStyle(() => ({ width: KNOB + x.value }));
  // Near the end the arrow turns into a check, so you know letting go will confirm.
  const arrowOut = useAnimatedStyle(() => ({ opacity: max ? interpolate(x.value, [max * 0.6, max * THRESHOLD], [1, 0], "clamp") : 1 }));
  const checkIn = useAnimatedStyle(() => ({ opacity: max ? interpolate(x.value, [max * 0.6, max * THRESHOLD], [0, 1], "clamp") : 0 }));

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
      {disabled ? null : <Animated.View style={trail} pointerEvents="none" className={cn("absolute top-1 left-1 h-12 rounded-full opacity-15", t.knob)} />}
      <Animated.View style={fade} pointerEvents="none" className="absolute inset-0 flex-row items-center justify-center pr-4 pl-14">
        <Text className={cn("flex-1 text-center text-lead font-semibold", t.text)}>{label}</Text>
        {/* Chevrons at the far end point the way to drag. */}
        <View className="flex-row">
          {["opacity-15", "opacity-25", "opacity-40"].map((o) => (
            <Icon key={o} name="chevron-right" size={14} strokeWidth={2} className={cn("-ml-1.5", o, t.text)} />
          ))}
        </View>
      </Animated.View>
      <Animated.View
        onStartShouldSetResponder={() => active}
        onResponderTerminationRequest={() => false}
        onResponderGrant={grant}
        onResponderMove={move}
        onResponderRelease={release}
        onResponderTerminate={() => x.set(withSpring(0))}
        style={knob} className={cn("size-12 items-center justify-center rounded-full", t.knob)}>
        {loading ? (
          <ActivityIndicator color={t.spinner} />
        ) : (
          <>
            <Animated.View style={arrowOut} className="absolute">
              <Icon name="chevron-right" size={22} strokeWidth={2} className={t.arrow} />
            </Animated.View>
            <Animated.View style={checkIn} className="absolute">
              <Icon name="check" size={22} strokeWidth={2.5} className={t.arrow} />
            </Animated.View>
          </>
        )}
      </Animated.View>
    </View>
  );
}
