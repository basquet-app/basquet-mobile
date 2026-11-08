import Svg, { Circle, G, Path } from "react-native-svg";
import { useResolveClassNames } from "uniwind";

const OPEN_EYE = "M2.5 12C4.5 7.8 8 5.5 12 5.5s7.5 2.3 9.5 6.5c-2 4.2-5.5 6.5-9.5 6.5S4.5 16.2 2.5 12z";
const CLOSED_LID = "M3 11c2.2 3 5.4 4.5 9 4.5s6.8-1.5 9-4.5";
const LASHES = ["M6.2 13.9 4.8 16", "M9.1 15.1 8.5 17.6", "M12 15.5v2.6", "M14.9 15.1l.6 2.5", "M17.8 13.9l1.4 2.1"];

// The web eye: open shows the balance, closed (lid and lashes) hides it.
export function EyeIcon({ closed, size = 18, className = "text-ink-2" }: { closed: boolean; size?: number; className?: string }) {
  const color = String(useResolveClassNames(className).color ?? "#a6a99e");
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      {closed ? (
        <G>
          <Path d={CLOSED_LID} />
          {LASHES.map((d) => (
            <Path key={d} d={d} />
          ))}
        </G>
      ) : (
        <G>
          <Path d={OPEN_EYE} />
          <Circle cx={12} cy={12} r={3} />
        </G>
      )}
    </Svg>
  );
}
