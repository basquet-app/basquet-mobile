import type { ReactNode } from "react";
import { StyledBlur } from "@/components/ui/StyledBlur";

// The web MobileDock: glass bar pinned to the bottom holding a page's main actions.
export function Dock({ children }: { children: ReactNode }) {
  return (
    <StyledBlur intensity={40} tint="dark" className="absolute inset-x-0 bottom-0 gap-2.5 border-t border-glass-line bg-glass-strong px-4 pt-4 pb-safe-offset-2">
      {children}
    </StyledBlur>
  );
}
