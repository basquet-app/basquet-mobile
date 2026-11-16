import { useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg";
import { COLORS } from "@/constants/theme";

// The shared card's backdrop, as on the X card (basquet-web og-theme): a grey glow from the top-left and an olive one from the
// bottom-right, over the canvas colour.
const GLOW = "#2f302a";
const GLOW2 = "#232a0e";

export function ShareCardGlow() {
  const [box, setBox] = useState({ w: 0, h: 0 });
  const onLayout = (e: LayoutChangeEvent) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });
  const r = Math.max(box.w, box.h);
  return (
    <View pointerEvents="none" className="absolute inset-0" onLayout={onLayout}>
      {box.w ? (
        <Svg width={box.w} height={box.h}>
          <Defs>
            <RadialGradient id="cardGlow" cx={0} cy={0} r={r * 0.55} gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor={GLOW} stopOpacity="1" />
              <Stop offset="1" stopColor={GLOW} stopOpacity="0" />
            </RadialGradient>
            <RadialGradient id="cardGlow2" cx={box.w} cy={box.h} r={r * 0.5} gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor={GLOW2} stopOpacity="1" />
              <Stop offset="1" stopColor={GLOW2} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Rect width={box.w} height={box.h} fill={COLORS.canvas} />
          <Rect width={box.w} height={box.h} fill="url(#cardGlow)" />
          <Rect width={box.w} height={box.h} fill="url(#cardGlow2)" />
        </Svg>
      ) : null}
    </View>
  );
}
