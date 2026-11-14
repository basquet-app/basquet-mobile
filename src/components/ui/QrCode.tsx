import Svg, { Path, Rect } from "react-native-svg";
import { qrPath } from "@/lib/qr-path";

// A scannable code, dark on white with a quiet border so wallet cameras read it in any theme.
export function QrCode({ value, label, size: px = 176 }: { value: string; label: string; size?: number }) {
  const { size, d } = qrPath(value);
  return (
    <Svg accessibilityLabel={label} width={px} height={px} viewBox={`-2 -2 ${size + 4} ${size + 4}`}>
      <Rect x={-2} y={-2} width={size + 4} height={size + 4} rx={2} fill="white" />
      <Path d={d} fill="black" />
    </Svg>
  );
}
