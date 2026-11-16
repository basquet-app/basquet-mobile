import { useState } from "react";
import { View, type GestureResponderEvent, type LayoutChangeEvent } from "react-native";
import Svg, { Circle, Defs, Line, LinearGradient, Path, Rect, Stop, Text as SvgText } from "react-native-svg";
import { Text } from "@/components/ui/Text";
import { COLORS, FONT } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { areaPath, scalePoints, smoothPath } from "@/lib/chart";
import { tap } from "@/lib/haptics";

const PAD = 14;
const GRID = [0.25, 0.5, 0.75];
// Keeps the marker and tag clear of the screen edges.
const INSET = 8;
const TAG = { height: 24, gap: 12, char: 6.8, pad: 10 };
const TICKS = 4;

type LineChartProps = {
  values: number[];
  className?: string;
  /** Text in the lime tag at the end point, e.g. the latest value. */
  tip?: string;
  /** One label per point; adds the date row and the scrub readout. */
  labels?: string[];
  formatValue?: (value: number) => string;
  /** Marker, guide and tag turn red, for a range that ended in a loss. */
  down?: boolean;
  onScrub?: (index: number | null) => void;
  /** A moment worth pointing out, e.g. when you bought: a thin guide and a dot at that point, with a small label. */
  mark?: { index: number; label: string };
};

// The web LineChart: dashed grid, and a green line with a green fade, guide, dot and price tag (red when the range is down); dates below; drag to read any point.
export function LineChart({ values, className = "h-42.5", tip, labels, formatValue, down, onScrub, mark }: LineChartProps) {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState<number | null>(null);
  const points = scalePoints(values, box.w - INSET * 2, box.h, PAD).map(([x, y]) => [x + INSET, y] as [number, number]);
  const line = smoothPath(points);
  const point = points[active ?? points.length - 1];
  const marked = mark ? points[mark.index] : undefined;
  const accent = down ? COLORS.down : COLORS.lime;
  const text = active != null && formatValue ? `${formatValue(values[active])}${labels ? ` · ${labels[active]}` : ""}` : tip;
  const tagW = text ? text.length * TAG.char + TAG.pad * 2 : 0;
  const tagX = point ? Math.min(Math.max(point[0] - tagW / 2, 0), box.w - tagW) : 0;
  const tagY = point ? (point[1] < TAG.height + TAG.gap ? point[1] + TAG.gap : point[1] - TAG.gap - TAG.height) : 0;
  const ticks = labels && labels.length > 1 ? Array.from({ length: TICKS }, (_, i) => labels[Math.round((i / (TICKS - 1)) * (labels.length - 1))]) : [];

  const onLayout = (e: LayoutChangeEvent) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  const pick = (e: GestureResponderEvent) => {
    if (!box.w || values.length < 2) return;
    const i = Math.round(Math.min(Math.max((e.nativeEvent.locationX - INSET) / (box.w - INSET * 2), 0), 1) * (values.length - 1));
    if (i !== active) tap();
    setActive(i);
    onScrub?.(i);
  };
  const release = () => {
    setActive(null);
    onScrub?.(null);
  };

  return (
    <View className="gap-2">
      <View
        className={cn("w-full", className)}
        onLayout={onLayout}
        onStartShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={pick}
        onResponderMove={pick}
        onResponderRelease={release}
        onResponderTerminate={release}
      >
        {box.w ? (
          <Svg width={box.w} height={box.h}>
            <Defs>
              <LinearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={accent} stopOpacity="0.18" />
                <Stop offset="1" stopColor={accent} stopOpacity="0" />
              </LinearGradient>
            </Defs>
            {GRID.map((f) => (
              <Line key={f} x1={0} x2={box.w} y1={Math.round(box.h * f) + 0.5} y2={Math.round(box.h * f) + 0.5} stroke={COLORS.line} strokeDasharray="3 5" />
            ))}
            <Path d={areaPath(line, box.w - INSET, box.h)} fill="url(#area)" />
            <Path d={line} stroke={accent} strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {marked && mark ? (
              <>
                <Line x1={marked[0]} x2={marked[0]} y1={12} y2={box.h} stroke={COLORS.ink3} strokeWidth={1} strokeDasharray="2 4" />
                <SvgText x={Math.min(Math.max(marked[0], 24), box.w - 24)} y={9} textAnchor="middle" fontSize={11} fontWeight="600" fontFamily={FONT} fill={COLORS.ink2}>
                  {mark.label}
                </SvgText>
                <Circle cx={marked[0]} cy={marked[1]} r={4} fill={COLORS.canvas} stroke={COLORS.ink} strokeWidth={2} />
              </>
            ) : null}
            {point ? <Line x1={point[0]} x2={point[0]} y1={point[1]} y2={box.h} stroke={accent} strokeWidth={1.5} strokeDasharray="3 4" /> : null}
            {point ? <Circle cx={point[0]} cy={point[1]} r={5} fill={accent} stroke={COLORS.canvas} strokeWidth={2} /> : null}
            {point && text ? (
              <>
                <Rect x={tagX} y={tagY} width={tagW} height={TAG.height} rx={TAG.height / 2} fill={accent} />
                <SvgText x={tagX + tagW / 2} y={tagY + 16} textAnchor="middle" fontSize={12} fontWeight="600" fontFamily={FONT} fill={COLORS.onLime}>
                  {text}
                </SvgText>
              </>
            ) : null}
          </Svg>
        ) : null}
      </View>
      {ticks.length ? (
        <View className="flex-row justify-between px-4">
          {ticks.map((t, i) => (
            <Text key={i} className="text-caption text-ink-3">
              {t}
            </Text>
          ))}
        </View>
      ) : null}
    </View>
  );
}
