import type { ReactNode } from "react";
import { useMemo } from "react";
import { Pressable, View } from "react-native";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";
import { STOCK_HEX } from "@/constants/theme";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

const SIZE = 132;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R = 59;
const TRACK = 8;
const GAP_PX = 4;
const C = 2 * Math.PI * R;
const INNER = R - 16; // generous band so the thin ring stays easy to tap
const OUTER = SIZE / 2;

type Arc = {
  key: string;
  color: string;
  start: number;
  end: number;
  dash: number;
  offset: number;
};

type AllocationDonutProps = {
  items: AllocationItem[];
  selected?: string | null;
  onSelect?: (label: string | null) => void;
  children?: ReactNode;
};

function toArcs(items: AllocationItem[]): Arc[] {
  const total = items.reduce((sum, it) => sum + it.weight, 0) || 1;
  // Round caps paint past the dash ends, so leave extra clearance for a clean gap.
  const cap = TRACK * 0.55;
  let cursor = 0;
  return items.map((it, i) => {
    const share = it.weight / total;
    const span = share * C;
    const dash = Math.max(2.5, span - GAP_PX - cap);
    const pad = (span - dash) / 2;
    const offset = cursor + pad;
    const start = cursor / C;
    const end = (cursor + span) / C;
    cursor += span;
    return {
      key: it.label,
      color: STOCK_HEX[colorAt(i, it.color)],
      start,
      end,
      dash,
      offset,
    };
  });
}

function hitArc(x: number, y: number, arcs: Arc[]): string | null {
  const dx = x - CX;
  const dy = y - CY;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < INNER) return null;
  if (dist > OUTER) return null;
  let t = Math.atan2(dx, -dy) / (2 * Math.PI);
  if (t < 0) t += 1;
  return arcs.find((a) => t >= a.start && t <= a.end)?.key ?? null;
}

// Slices are tappable; tapping the hole clears the selection.
export function AllocationDonut({ items, selected = null, onSelect, children }: AllocationDonutProps) {
  const arcs = useMemo(() => toArcs(items), [items]);

  return (
    <Animated.View entering={FadeIn.duration(280)} className="items-center justify-center" style={{ width: SIZE, height: SIZE }}>
      <Pressable
        accessibilityRole="adjustable"
        accessibilityLabel="Portfolio stock mix"
        onPress={(e) => {
          const { locationX, locationY } = e.nativeEvent;
          const key = hitArc(locationX, locationY, arcs);
          if (key == null) onSelect?.(null);
          else onSelect?.(key === selected ? null : key);
        }}
        className="size-full"
      >
        <Svg width={SIZE} height={SIZE}>
          {arcs.map((a) => {
            const active = a.key === selected;
            return (
              <Circle
                key={a.key}
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke={a.color}
                strokeWidth={active ? TRACK + 3 : TRACK}
                strokeOpacity={selected && !active ? 0.25 : 1}
                strokeDasharray={`${a.dash} ${C}`}
                strokeDashoffset={-a.offset}
                strokeLinecap="round"
                rotation={-90}
                originX={CX}
                originY={CY}
              />
            );
          })}
        </Svg>
      </Pressable>

      {children ? (
        <View className="absolute inset-0 items-center justify-center" pointerEvents="none">
          <Animated.View key={selected ?? "all"} entering={ZoomIn.duration(180).springify().damping(18)} className="items-center justify-center px-5">
            {children}
          </Animated.View>
        </View>
      ) : null}
    </Animated.View>
  );
}
