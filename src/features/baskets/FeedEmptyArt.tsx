import Svg, { Path, Rect } from "react-native-svg";
import { COLORS } from "@/constants/theme";

// The web FeedEmptyArt: a glass note with text lines and a lime reply with an up arrow.
export function FeedEmptyArt() {
  return (
    <Svg width={120} height={80} viewBox="0 0 120 80">
      <Path
        d="M14 10h60a12 12 0 0 1 12 12v14a12 12 0 0 1-12 12H28l-10 8 1.5-9A12 12 0 0 1 2 36V22a12 12 0 0 1 12-12z"
        fill="rgba(255, 255, 255, 0.08)"
        stroke="rgba(255, 255, 255, 0.08)"
        strokeWidth={1}
      />
      <Rect x="14" y="22" width="48" height="5" rx="2.5" fill={COLORS.ink3} />
      <Rect x="14" y="32" width="32" height="5" rx="2.5" fill={COLORS.ink3} opacity={0.6} />
      <Path d="M70 38h36a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10h-4l1 8-9-8H70a10 10 0 0 1-10-10v-8a10 10 0 0 1 10-10z" fill={COLORS.lime} />
      <Path d="M80 57l7-7 5 4 8-8m0 0h-6m6 0v6" fill="none" stroke={COLORS.onLime} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
