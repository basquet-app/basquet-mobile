import type { ReactNode } from "react";
import { View } from "react-native";
import { cn } from "@/lib/cn";

type GlassProps = { children: ReactNode; className?: string; radius?: "md" | "lg" };

// Frosted glass panel from the design system: translucent fill and a hairline rim.
export function Glass({ children, className, radius = "lg" }: GlassProps) {
  return <View className={cn("overflow-hidden border border-glass-line bg-glass", radius === "lg" ? "rounded-lg" : "rounded-md", className)}>{children}</View>;
}
