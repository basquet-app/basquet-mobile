import type { ReactNode } from "react";
import { useMemo } from "react";
import { Pressable, View } from "react-native";
import Animated, { FadeIn, ZoomIn } from "react-native-reanimated";
import Svg, { Circle, Defs, RadialGradient, Stop } from "react-native-svg";
import { STOCK_HEX } from "@/constants/theme";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

const SIZE = 136;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R = 52;
const TRACK = 12;
const GAP_PX = 4; // clear air between rounded slices
const C = 2 * Math.PI * R;
const INNER = R - TRACK / 2 - 2;
const OUTER = R + TRACK / 2 + 8;

type Arc = {
  key: string;
  color: string;
  start: number; // 0..1 around the ring, 0 = top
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

// Interactive weighted ring: soft track, rounded slices, glow on focus. Tap a slice or the hole.
export function AllocationDonut({ items, selected = null, onSelect, children }: AllocationDonutProps) {
  const arcs = useMemo(() => toArcs(items), [items]);
  const focus = arcs.find((a) => a.key === selected);
  const dimmed = Boolean(selected);
  const ambience = focus?.color ?? STOCK_HEX[1];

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
          <Defs>
            <RadialGradient id="donutAmbience" cx={CX} cy={CY} r={R + 20} gradientUnits="userSpaceOnUse">
              <Stop offset="0.4" stopColor={ambience} stopOpacity={focus ? 0.28 : 0.1} />
              <Stop offset="0.75" stopColor={ambience} stopOpacity={focus ? 0.1 : 0.03} />
              <Stop offset="1" stopColor={ambience} stopOpacity="0" />
            </RadialGradient>
          </Defs>

          {/* Soft colour wash behind the ring */}
          <Circle cx={CX} cy={CY} r={R + 14} fill="url(#donutAmbience)" />

          {/* Recessed track */}
          <Circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={TRACK + 3} />
          <Circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth={TRACK} />

          {/* Soft under-glow for each slice */}
          {arcs.map((a) => (
            <Circle
              key={`${a.key}-glow`}
              cx={CX}
              cy={CY}
              r={R}
              fill="none"
              stroke={a.color}
              strokeWidth={TRACK + 5}
              strokeOpacity={a.key === selected ? 0.38 : dimmed ? 0.05 : 0.16}
              strokeDasharray={`${a.dash} ${C}`}
              strokeDashoffset={-a.offset}
              strokeLinecap="round"
              rotation={-90}
              originX={CX}
              originY={CY}
            />
          ))}

          {/* Crisp rounded slices */}
          {arcs.map((a) => {
            const active = a.key === selected;
            const mute = dimmed && !active;
            return (
              <Circle
                key={a.key}
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke={a.color}
                strokeWidth={active ? TRACK + 2.5 : TRACK}
                strokeOpacity={mute ? 0.22 : 1}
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
