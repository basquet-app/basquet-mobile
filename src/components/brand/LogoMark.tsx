import Svg, { Circle, Path } from "react-native-svg";
import { COLORS } from "@/constants/theme";

// The bowl holding three balls, biggest first; same path data as the web. `dark` draws it for lime cards.
export function LogoMark({ size = 28, dark }: { size?: number; dark?: boolean }) {
  const ink = dark ? COLORS.onLime : COLORS.ink;
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path fill={ink} d="M6 22.5h36a18 18 0 0 1-36 0z" />
      <Circle fill={dark ? COLORS.canvas : COLORS.lime} cx={14.5} cy={14.5} r={6.5} />
      <Circle fill={ink} cx={27} cy={16} r={5} />
      <Circle fill={ink} cx={37} cy={17.5} r={3.5} />
    </Svg>
  );
}
