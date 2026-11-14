import { useId, useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Svg, { Defs, LinearGradient, Path, Stop } from "react-native-svg";
import { COLORS } from "@/constants/theme";
import { areaPath, scalePoints, smoothPath } from "@/lib/chart";

type SparklineProps = {
  values: number[];
  className?: string;
  /** Colour by this instead of the line's own direction, when the card shows a different return next to it. */
  up?: boolean;
};

// Small trend line with a soft fade under it; lime when up, red when down.
export function Sparkline({ values, className = "h-10 w-20", up: upOverride }: SparklineProps) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  // Each card needs its own gradient id.
  const id = `spark${useId().replace(/:/g, "")}`;
  const up = upOverride ?? values[values.length - 1] >= values[0];
  const color = up ? COLORS.lime : COLORS.down;
  const line = smoothPath(scalePoints(values, size.w, size.h, 3));
  const onLayout = (e: LayoutChangeEvent) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  return (
    <View className={className} onLayout={onLayout}>
      {size.w ? (
        <Svg width={size.w} height={size.h}>
          <Defs>
            <LinearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0" stopColor={color} stopOpacity="0.22" />
              <Stop offset="1" stopColor={color} stopOpacity="0" />
            </LinearGradient>
          </Defs>
          <Path d={areaPath(line, size.w, size.h)} fill={`url(#${id})`} />
          <Path d={line} stroke={color} strokeWidth={1.75} fill="none" strokeLinecap="round" />
        </Svg>
      ) : null}
    </View>
  );
}
