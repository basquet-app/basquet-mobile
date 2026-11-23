import Svg, { Path } from "react-native-svg";
import { COLORS } from "@/constants/theme";

// Apple's logo in one color, on the white button as Apple's sign-in guidelines allow.
export function AppleMark({ size = 20, color = COLORS.onPaper }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path fill={color} d="M16.37 12.62c-.03-2.6 2.13-3.86 2.22-3.92-1.21-1.77-3.09-2.01-3.76-2.04-1.6-.16-3.12.94-3.93.94-.81 0-2.06-.92-3.39-.89-1.74.03-3.35 1.01-4.25 2.57-1.81 3.14-.46 7.79 1.3 10.34.86 1.25 1.89 2.65 3.23 2.6 1.3-.05 1.79-.84 3.36-.84 1.57 0 2.01.84 3.38.81 1.4-.02 2.28-1.27 3.13-2.53.99-1.45 1.4-2.86 1.42-2.93-.03-.01-2.72-1.04-2.75-4.12zM13.79 5c.71-.87 1.2-2.07 1.06-3.27-1.03.04-2.28.69-3.01 1.55-.66.76-1.24 1.98-1.08 3.16 1.15.09 2.32-.58 3.03-1.44z" />
    </Svg>
  );
}
