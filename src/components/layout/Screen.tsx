import type { ReactNode } from "react";
import { ScrollView } from "react-native";
import { cn } from "@/lib/cn";

type ScreenProps = {
  children: ReactNode;
  className?: string;
  /** Leave room for a docked bar at the bottom. */
  docked?: boolean;
};

// Scrolls under the native large title and tab bar; automatic insets keep content clear of both.
export function Screen({ children, className, docked }: ScreenProps) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      className="flex-1 bg-canvas"
      contentContainerClassName={cn("gap-8 pt-2", docked ? "pb-36" : "pb-12", className)}
    >
      {children}
    </ScrollView>
  );
}
