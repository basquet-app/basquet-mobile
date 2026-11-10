import { useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Svg, { Circle, Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import { COLORS } from "@/constants/theme";

const RINGS = [
  { r: 64, o: 0.2 },
  { r: 108, o: 0.14 },
  { r: 156, o: 0.09 },
  { r: 210, o: 0.05 },
];

// Basket of the week backdrop: lime bloom from the top-right with rings fading outward.
export function WeekArt() {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const onLayout = (e: LayoutChangeEvent) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  const cx = box.w * 0.92;
  const cy = box.h * 0.08;
  return (
    <View pointerEvents="none" className="absolute inset-0" onLayout={onLayout}>
      {box.w ? (
        <Svg width={box.w} height={box.h}>
          <Defs>
            <RadialGradient id="weekGlow" cx={cx} cy={cy} r={box.w * 0.85} gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor={COLORS.lime} stopOpacity="0.38" />
              <Stop offset="0.35" stopColor={COLORS.lime} stopOpacity="0.12" />
              <Stop offset="1" stopColor={COLORS.lime} stopOpacity="0" />
            </RadialGradient>
            <RadialGradient id="weekCore" cx={cx} cy={cy} r={box.w * 0.28} gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor={COLORS.lime} stopOpacity="0.22" />
              <Stop offset="1" stopColor={COLORS.lime} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect width={box.w} height={box.h} fill={COLORS.surface} />
          <Rect width={box.w} height={box.h} fill="url(#weekGlow)" />
          <Rect width={box.w} height={box.h} fill="url(#weekCore)" />
          {RINGS.map(({ r, o }) => (
            <Circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke={COLORS.lime} strokeOpacity={o} strokeWidth={1} />
          ))}
        </Svg>
      ) : null}
    </View>
  );
}
