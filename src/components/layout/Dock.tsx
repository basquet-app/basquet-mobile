import type { ReactNode } from "react";
import { StyledBlur } from "@/components/ui/StyledBlur";

// The web MobileDock: a frosted bar pinned to the bottom holding a page's main actions; strong blur and a dark tint so what scrolls
// behind it never shows through the buttons.
export function Dock({ children }: { children: ReactNode }) {
  return (
    <StyledBlur intensity={90} tint="dark" className="absolute inset-x-0 bottom-0 gap-2.5 overflow-hidden border-t border-glass-line bg-canvas/70 px-4 pt-4 pb-safe-offset-2">
      {children}
    </StyledBlur>
  );
}
