import type { ReactNode } from "react";
import { Circle, G, Path, Rect } from "react-native-svg";
import type { IconName } from "@/constants/icons";

// The web's duotone glyphs (glyphs.tsx): a soft tinted fill under a crisp outline, both in currentColor.
const Soft = ({ children }: { children: ReactNode }) => (
  <G fill="currentColor" opacity={0.28} stroke="none">
    {children}
  </G>
);

const BASKET = "M3.5 10h17M5 10l1.3 8.2a2 2 0 0 0 2 1.8h7.4a2 2 0 0 0 2-1.8L19 10M8.5 10V8.5a3.5 3.5 0 0 1 7 0V10";
const BASKET_FILL = "M5 10h14l-1.3 8.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z";

export const GLYPHS: Partial<Record<IconName, ReactNode>> = {
  users: (
    <>
      <Soft>
        <Circle cx="9" cy="8" r="3.5" />
        <Path d="M2.5 19.5a6.5 6.5 0 0 1 13 0z" />
      </Soft>
      <Circle cx="9" cy="8" r="3.5" />
      <Path d="M2.5 19.5a6.5 6.5 0 0 1 13 0M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14a6.5 6.5 0 0 1 4 5.5" />
    </>
  ),
  plus: (
    <>
      <Soft>
        <Path d={BASKET_FILL} />
      </Soft>
      <Path d={`${BASKET}M12 12.8v4.4M9.8 15h4.4`} />
    </>
  ),
  gift: (
    <>
      <Soft>
        <Rect x="5" y="11" width="14" height="9" rx="1.5" />
      </Soft>
      <Rect x="3.5" y="7.5" width="17" height="3.5" rx="1.2" />
      <Path d="M5 11v7.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V11M12 7.5V20" />
      <Path d="M12 7.5C10.5 4.5 7 4.2 7 6.1 7 7.5 9.5 7.5 12 7.5zM12 7.5c1.5-3 5-3.3 5-1.4 0 1.4-2.5 1.4-5 1.4z" />
    </>
  ),
  repeat: (
    <>
      <Soft>
        <Circle cx="12" cy="12" r="4.5" />
      </Soft>
      <Circle cx="12" cy="12" r="4.5" />
      <Path d="M4.6 9.5A8 8 0 0 1 17.7 6.3M18 3v3.4h-3.4M19.4 14.5A8 8 0 0 1 6.3 17.7M6 21v-3.4h3.4" />
    </>
  ),
  "trend-up": (
    <>
      <Soft>
        <Rect x="4" y="15" width="3.5" height="5" rx="1" />
        <Rect x="10.25" y="12" width="3.5" height="8" rx="1" />
        <Rect x="16.5" y="9" width="3.5" height="11" rx="1" />
      </Soft>
      <Path d="M4 11.5 9 7.5l3 2.2L19 4.5M15 4h4.2v4.2" />
    </>
  ),
  copy: (
    <>
      <Soft>
        <Rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
      </Soft>
      <Rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
      <Path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5M14.5 12v5M12 14.5h5" />
    </>
  ),
  trophy: (
    <>
      <Soft>
        <Path d="M7 4h10v5a5 5 0 0 1-10 0z" />
      </Soft>
      <Path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H5a2 2 0 0 0 0 4h2.4M17 6h2a2 2 0 0 1 0 4h-2.4M12 14v3.5M8.5 20.5h7M10 17.5h4" />
      <Path d="m12 6.6.7 1.4 1.5.2-1.1 1 .3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1 1.5-.2z" fill="currentColor" stroke="none" />
    </>
  ),
  swap: (
    <>
      <Soft>
        <Path d="M2.5 13a2.5 2.5 0 0 0 5 0zM16.5 13a2.5 2.5 0 0 0 5 0z" />
      </Soft>
      <Path d="M12 5v15M8 20h8M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z" />
      <Circle cx="12" cy="4.5" r="1" fill="currentColor" />
    </>
  ),
  bell: (
    <>
      <Soft>
        <Path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
      </Soft>
      <Path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21a2 2 0 0 0 4 0M12 3v2" />
    </>
  ),
  "arrow-down-left": (
    <>
      <Soft>
        <Rect x="3" y="8" width="18" height="12" rx="2.5" />
      </Soft>
      <Rect x="3" y="8" width="18" height="12" rx="2.5" />
      <Path d="M12 3v8M9 8l3 3 3-3M16 15.5h2" />
    </>
  ),
  deposit: (
    <>
      <Soft>
        <Path d="M4 14h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </Soft>
      <Path d="M12 3.5v11M8 10.5l4 4 4-4M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </>
  ),
  withdraw: (
    <>
      <Soft>
        <Path d="M4 14h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
      </Soft>
      <Path d="M12 14.5v-11M8 7.5l4-4 4 4M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </>
  ),
  sparkle: (
    <>
      <Soft>
        <Path d="M10.5 6c.7 4.2 2.8 6.8 7.5 7.5-4.7.7-6.8 3.3-7.5 7.5-.7-4.2-2.8-6.8-7.5-7.5 4.7-.7 6.8-3.3 7.5-7.5z" />
      </Soft>
      <Path d="M10.5 6c.7 4.2 2.8 6.8 7.5 7.5-4.7.7-6.8 3.3-7.5 7.5-.7-4.2-2.8-6.8-7.5-7.5 4.7-.7 6.8-3.3 7.5-7.5zM18 2.5c.3 1.6 1 2.3 2.5 2.5-1.5.2-2.2.9-2.5 2.5-.3-1.6-1-2.3-2.5-2.5 1.5-.2 2.2-.9 2.5-2.5z" />
    </>
  ),
};
