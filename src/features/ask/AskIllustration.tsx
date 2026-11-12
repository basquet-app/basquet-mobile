import Svg, { Circle, Defs, G, LinearGradient, Path, RadialGradient, Rect, Stop } from "react-native-svg";
import { COLORS } from "@/constants/theme";

const GLASS = "rgba(255, 255, 255, 0.08)";
const GLASS_LINE = "rgba(255, 255, 255, 0.12)";
const STAR = "M0-7c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z";

// The web Ask empty-state art: a chat bubble with a rising line, a typing bubble, and a lime sparkle with a soft glow.
export function AskIllustration() {
  return (
    <Svg width={240} height={160} viewBox="0 0 240 160" accessible={false}>
      <Defs>
        <LinearGradient id="askSpark" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#e2f98f" />
          <Stop offset="1" stopColor={COLORS.lime} />
        </LinearGradient>
        <RadialGradient id="askGlow" cx="150" cy="84" r="76" gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={COLORS.lime} stopOpacity="0.18" />
          <Stop offset="1" stopColor={COLORS.lime} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx={150} cy={84} r={76} fill="url(#askGlow)" />
      <Path d="M56 34h68a22 22 0 0 1 22 22v20a22 22 0 0 1-22 22H66l-14 12 2-13a22 22 0 0 1-20-21V56a22 22 0 0 1 22-22z" fill={GLASS} stroke={GLASS_LINE} strokeWidth={1} />
      <Path d="M52 80l14-8 13 4 16-13 15 4 16-14" fill="none" stroke={COLORS.lime} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
      <Rect x={70} y={112} width={58} height={26} rx={13} fill="rgba(255, 255, 255, 0.12)" stroke={GLASS_LINE} strokeWidth={1} />
      {[87, 99, 111].map((cx) => (
        <Circle key={cx} cx={cx} cy={125} r={3} fill={COLORS.ink3} />
      ))}
      <Path d="M172 34c4 36 14 46 46 50-32 4-42 14-46 50-4-36-14-46-46-50 32-4 42-14 46-50z" fill="url(#askSpark)" />
      <G fill={COLORS.lime}>
        <Path d={STAR} transform="translate(30 76)" />
        <Path d={STAR} transform="translate(222 128) scale(0.7)" />
        <Circle cx={44} cy={110} r={2.5} />
      </G>
    </Svg>
  );
}
