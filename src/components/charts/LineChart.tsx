import { useState } from "react";
import { View, type GestureResponderEvent, type LayoutChangeEvent } from "react-native";
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from "react-native-svg";
import { COLORS } from "@/constants/theme";
import { areaPath, scalePoints, smoothPath } from "@/lib/chart";
import { tap } from "@/lib/haptics";

const PAD = 12;
// Keeps the end marker clear of the screen edges.
const INSET = 8;

type LineChartProps = {
  values: number[];
  className?: string;
  /** Called with the touched point while scrubbing, and null when the finger lifts. */
  onScrub?: (index: number | null) => void;
};

// White price line over faint grid lines and a soft fill (the Figma chart); drag to read any point, with haptic ticks.
export function LineChart({ values, className = "h-48", onScrub }: LineChartProps) {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState<number | null>(null);
  const points = scalePoints(values, box.w - INSET * 2, box.h, PAD).map(([x, y]) => [x + INSET, y] as [number, number]);
  const marker = points[active ?? points.length - 1];

  const onLayout = (e: LayoutChangeEvent) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  const pick = (e: GestureResponderEvent) => {
    if (!box.w || values.length < 2) return;
    const i = Math.round(Math.min(Math.max(e.nativeEvent.locationX / box.w, 0), 1) * (values.length - 1));
    if (i !== active) tap();
    setActive(i);
    onScrub?.(i);
  };
  const release = () => {
    setActive(null);
    onScrub?.(null);
  };

  return (
    <View
      className={className}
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
              <Stop offset="0" stopColor={COLORS.ink} stopOpacity="0.12" />
              <Stop offset="1" stopColor={COLORS.ink} stopOpacity="0" />
            </LinearGradient>
          </Defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <Line key={f} x1={0} x2={box.w} y1={Math.round(box.h * f) + 0.5} y2={Math.round(box.h * f) + 0.5} stroke={COLORS.line} strokeWidth={1} />
          ))}
          <Path d={areaPath(smoothPath(points), box.w - INSET, box.h)} fill="url(#area)" />
          <Path d={smoothPath(points)} stroke={COLORS.ink} strokeWidth={2} fill="none" strokeLinecap="round" />
          {active != null && marker ? <Line x1={marker[0]} x2={marker[0]} y1={0} y2={box.h} stroke={COLORS.ink3} strokeWidth={1} strokeDasharray="3 4" /> : null}
          {marker ? <Circle cx={marker[0]} cy={marker[1]} r={5} fill={COLORS.lime} stroke={COLORS.canvas} strokeWidth={2} /> : null}
        </Svg>
      ) : null}
    </View>
  );
}
