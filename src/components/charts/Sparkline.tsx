import { useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Svg, { Path } from "react-native-svg";
import { COLORS } from "@/constants/theme";
import { scalePoints, smoothPath } from "@/lib/chart";

type SparklineProps = {
  values: number[];
  className?: string;
  /** "dark" draws in near-black, for lime and white cards. */
  tone?: "dark";
};

// Small trend line that fills its box; lime when up, red when down, dark on solid cards.
export function Sparkline({ values, className = "h-10 w-20", tone }: SparklineProps) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const up = values[values.length - 1] >= values[0];
  const color = tone === "dark" ? COLORS.onLime : up ? COLORS.lime : COLORS.down;
  const onLayout = (e: LayoutChangeEvent) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  return (
    <View className={className} onLayout={onLayout}>
      {size.w ? (
        <Svg width={size.w} height={size.h}>
          <Path d={smoothPath(scalePoints(values, size.w, size.h, 3))} stroke={color} strokeWidth={1.75} fill="none" strokeLinecap="round" />
        </Svg>
      ) : null}
    </View>
  );
}
