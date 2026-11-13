import type { ReactNode } from "react";
import { Circle, G, Path, Rect } from "react-native-svg";
import type { IconName } from "@/constants/icons";

const Soft = ({ children }: { children: ReactNode }) => (
  <G fill="currentColor" opacity={0.28} stroke="none">
    {children}
  </G>
);

// The web's glyphs-events.tsx: duotone glyphs for the remaining notification and activity events, so every row reads as one set.
export const EVENT_GLYPHS: Partial<Record<IconName, ReactNode>> = {
  "trend-down": (
    <>
      <Soft>
        <Rect x="4" y="9" width="3.5" height="11" rx="1" />
        <Rect x="10.25" y="12" width="3.5" height="8" rx="1" />
        <Rect x="16.5" y="15" width="3.5" height="5" rx="1" />
      </Soft>
      <Path d="M4 4.5 9 8.5l3-2.2L19 11.5M15 12h4.2V7.8" />
    </>
  ),
  "smile-plus": (
    <>
      <Soft>
        <Circle cx="12" cy="12" r="9" />
      </Soft>
      <Path d="M20.9 11a9 9 0 1 1-7.9-7.9M8 14s1.5 2 4 2 4-2 4-2M16 5h6M19 2v6" />
      <Circle cx="9" cy="9.5" r="1" fill="currentColor" stroke="none" />
      <Circle cx="15" cy="9.5" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  "copy-trade": (
    <>
      <Soft>
        <Rect x="4" y="7" width="16" height="10" rx="3" />
      </Soft>
      <Path d="M20 12v-2a3 3 0 0 0-3-3H4M8 3 4 7l4 4M4 12v2a3 3 0 0 0 3 3h13M16 13l4 4-4 4" />
    </>
  ),
  "arrow-up": (
    <>
      <Soft>
        <Circle cx="12" cy="12" r="9" />
      </Soft>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M12 16.5v-9M8 11.3l4-3.8 4 3.8" />
    </>
  ),
  // Plain tick, as on the web: the tinted chip behind it is the fill.
  check: <Path d="M5 12.5l4.5 4.5L19 7" strokeWidth={2} />,
  alert: (
    <>
      <Soft>
        <Path d="M10.3 4.2a2 2 0 0 1 3.4 0l7.4 12.8A2 2 0 0 1 19.4 20H4.6a2 2 0 0 1-1.7-3z" />
      </Soft>
      <Path d="M10.3 4.2a2 2 0 0 1 3.4 0l7.4 12.8A2 2 0 0 1 19.4 20H4.6a2 2 0 0 1-1.7-3zM12 9.5v4" />
      <Circle cx="12" cy="16.6" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
};
