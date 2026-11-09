import { useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Svg, { Circle, Defs, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { COLORS } from "@/constants/theme";
import { scalePoints, smoothPath } from "@/lib/chart";

const RINGS = [70, 120, 170, 220];

// Basket of the week backdrop: a lime glow in the top-right with rings spreading from it, and the basket's year as a faint line on the right.
export function WeekArt({ spark }: { spark: number[] }) {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const onLayout = (e: LayoutChangeEvent) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  // The trend stays on the right half and low, clear of the return and the text.
  const chartH = box.h * 0.18;
  const left = box.w * 0.5;
  const line = smoothPath(scalePoints(spark, box.w - left, chartH, 4).map(([x, y]) => [x + left, y + box.h - chartH - 84] as [number, number]));
  return (
    <View pointerEvents="none" className="absolute inset-0" onLayout={onLayout}>
      {box.w ? (
        <Svg width={box.w} height={box.h}>
          <Defs>
            <RadialGradient id="weekGlow" cx={box.w} cy={0} r={box.w * 0.9} gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor={COLORS.lime} stopOpacity="0.32" />
              <Stop offset="1" stopColor={COLORS.lime} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect width={box.w} height={box.h} fill={COLORS.surface} />
          <Rect width={box.w} height={box.h} fill="url(#weekGlow)" />
          {RINGS.map((r) => (
            <Circle key={r} cx={box.w} cy={0} r={r} fill="none" stroke={COLORS.lime} strokeOpacity={0.12} strokeWidth={1} />
          ))}
          <Path d={line} stroke={COLORS.lime} strokeOpacity={0.3} strokeWidth={1.5} fill="none" />
        </Svg>
      ) : null}
    </View>
  );
}
