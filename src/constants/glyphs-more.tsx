import type { ReactNode } from "react";
import { Circle, G, Path } from "react-native-svg";
import type { IconName } from "@/constants/icons";

// Duotone versions of icons that used to fall back to the plain line icon in content (sold notices, Learn, empty states,
// Settings): the same soft tinted fill under a crisp outline as glyphs.tsx.
const Soft = ({ children }: { children: ReactNode }) => (
  <G fill="currentColor" opacity={0.28} stroke="none">
    {children}
  </G>
);

const BASKET = "M3.5 10h17M5 10l1.3 8.2a2 2 0 0 0 2 1.8h7.4a2 2 0 0 0 2-1.8L19 10M8.5 10V8.5a3.5 3.5 0 0 1 7 0V10";
const BASKET_FILL = "M5 10h14l-1.3 8.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z";
const RING = "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z";

export const MORE_GLYPHS: Partial<Record<IconName, ReactNode>> = {
  // Sold: the "bought" basket (plus) with a minus.
  minus: (
    <>
      <Soft>
        <Path d={BASKET_FILL} />
      </Soft>
      <Path d={`${BASKET}M9.8 15h4.4`} />
    </>
  ),
  basket: (
    <>
      <Soft>
        <Path d={BASKET_FILL} />
      </Soft>
      <Path d={BASKET} />
    </>
  ),
  globe: (
    <>
      <Soft>
        <Path d={RING} />
      </Soft>
      <Path d={`${RING}M3.5 9h17M3.5 15h17M12 3c2.5 2.6 3.5 5.6 3.5 9s-1 6.4-3.5 9c-2.5-2.6-3.5-5.6-3.5-9s1-6.4 3.5-9z`} />
    </>
  ),
  pie: (
    <>
      <Soft>
        <Path d="M13.5 3a7.5 7.5 0 0 1 7.5 7.5h-7.5z" />
      </Soft>
      <Path d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5zM13.5 3a7.5 7.5 0 0 1 7.5 7.5h-7.5z" />
    </>
  ),
  help: (
    <>
      <Soft>
        <Path d={RING} />
      </Soft>
      <Path d={`${RING}M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v.01`} />
    </>
  ),
  pencil: (
    <>
      <Soft>
        <Path d="M4.5 19.5l1-4.2L16 4.8a2.1 2.1 0 0 1 3 3L8.5 18.3z" />
      </Soft>
      <Path d="M15.5 5.5l3 3M4.5 19.5l1-4.2L16 4.8a2.1 2.1 0 0 1 3 3L8.5 18.3z" />
    </>
  ),
  bookmark: (
    <>
      <Soft>
        <Path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4-6.5 4v-16a1 1 0 0 1 1-1z" />
      </Soft>
      <Path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4-6.5 4v-16a1 1 0 0 1 1-1z" />
    </>
  ),
  search: (
    <>
      <Soft>
        <Circle cx="11" cy="11" r="7" />
      </Soft>
      <Circle cx="11" cy="11" r="7" />
      <Path d="M20.5 20.5 16 16" />
    </>
  ),
  send: (
    <>
      <Soft>
        <Path d="M21 3l-7 18-4-7-7-4z" />
      </Soft>
      <Path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />
    </>
  ),
};
