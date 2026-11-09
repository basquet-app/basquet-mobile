import Svg, { Circle, Path } from "react-native-svg";
import { useResolveClassNames } from "uniwind";
import { ICON_PATHS, type IconName } from "@/constants/icons";

type IconProps = {
  name: IconName;
  size?: number;
  /** A text-* class; its colour becomes the stroke. */
  className?: string;
  strokeWidth?: number;
  /** Fills the shape in the same colour, e.g. a saved bookmark. */
  filled?: boolean;
};

// The web icon set, drawn from the same 24px path data.
export function Icon({ name, size = 22, className = "text-ink", strokeWidth = 1.5, filled }: IconProps) {
  const color = String(useResolveClassNames(className).color ?? "#f4f5f0");
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {ICON_PATHS[name].map((part, i) =>
        typeof part === "string" ? <Path key={i} d={part} fill={filled ? color : "none"} /> : <Circle key={i} cx={part.cx} cy={part.cy} r={part.r} fill={color} stroke="none" />,
      )}
    </Svg>
  );
}
