import type { ReactNode } from "react";
import { ScrollView } from "react-native";
import { cn } from "@/lib/cn";

// Content area of a bottom sheet: centred column like the web dialog, scrolls clear of the keyboard.
export function SheetBody({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets contentContainerClassName={cn("items-center gap-4 px-6 pt-8 pb-safe-offset-6", className)}>
      {children}
    </ScrollView>
  );
}
