import type { ReactNode } from "react";
import { Circle, G, Path, Rect } from "react-native-svg";
import type { IconName } from "@/constants/icons";

// The web's account and settings glyphs (glyphs-account.tsx), drawn like the ones in glyphs.tsx.
const Soft = ({ children }: { children: ReactNode }) => (
  <G fill="currentColor" opacity={0.28} stroke="none">
    {children}
  </G>
);

export const ACCOUNT_GLYPHS: Partial<Record<IconName, ReactNode>> = {
  wallet: (
    <>
      <Soft>
        <Path d="M4 7.5v10A2.5 2.5 0 0 0 6.5 20H19a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5z" />
      </Soft>
      <Path d="M17.5 9V6.5A1.5 1.5 0 0 0 16 5H6.5A2.5 2.5 0 0 0 4 7.5v10A2.5 2.5 0 0 0 6.5 20H19a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6.5A2.5 2.5 0 0 1 4 7.5" />
      <Circle cx="16" cy="14.5" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  card: (
    <>
      <Soft>
        <Rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      </Soft>
      <Rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <Path d="M3 10h18M7 15h3" />
    </>
  ),
  lock: (
    <>
      <Soft>
        <Rect x="5" y="11" width="14" height="10" rx="1.5" />
      </Soft>
      <Rect x="5" y="11" width="14" height="10" rx="1.5" />
      <Path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2" />
    </>
  ),
  shield: (
    <>
      <Soft>
        <Path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z" />
      </Soft>
      <Path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6zM9 12l2.2 2.2L15.5 10" />
    </>
  ),
  mail: (
    <>
      <Soft>
        <Rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      </Soft>
      <Rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <Path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  sliders: (
    <>
      <Soft>
        <Circle cx="16" cy="7" r="2.5" />
        <Circle cx="9" cy="17" r="2.5" />
      </Soft>
      <Path d="M4 7h9.5M18.5 7H20M4 17h2.5M11.5 17H20" />
      <Circle cx="16" cy="7" r="2.5" />
      <Circle cx="9" cy="17" r="2.5" />
    </>
  ),
  zap: (
    <>
      <Soft>
        <Path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z" />
      </Soft>
      <Path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z" />
    </>
  ),
};
