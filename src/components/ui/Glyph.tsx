import Svg from "react-native-svg";
import { useResolveClassNames } from "uniwind";
import { GLYPHS } from "@/constants/glyphs";
import { ACCOUNT_GLYPHS } from "@/constants/glyphs-account";
import { EVENT_GLYPHS } from "@/constants/glyphs-events";
import { MORE_GLYPHS } from "@/constants/glyphs-more";
import type { IconName } from "@/constants/icons";
import { Icon } from "./Icon";

type GlyphProps = { icon: IconName; size?: number; className?: string };

// The web Glyph: duotone icons for content (activity, notifications). Controls keep the line Icon.
export function Glyph({ icon, size = 22, className = "text-ink" }: GlyphProps) {
  const color = String(useResolveClassNames(className).color ?? "#f4f5f0");
  const glyph = GLYPHS[icon] ?? ACCOUNT_GLYPHS[icon] ?? EVENT_GLYPHS[icon] ?? MORE_GLYPHS[icon];
  if (!glyph) return <Icon name={icon} size={size - 2} className={className} />;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" color={color} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      {glyph}
    </Svg>
  );
}
