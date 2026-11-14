import type { ComponentRef, ReactNode, RefObject } from "react";
import { ScrollView, View } from "react-native";
import { Backdrop } from "@/components/brand/Backdrop";
import { cn } from "@/lib/cn";

type ScreenProps = {
  /** The top bar (MainAppBar or AppBar); it sits over the backdrop. */
  header: ReactNode;
  children: ReactNode;
  className?: string;
  /** Leaves room for the floating tab bar or a docked action bar. */
  bottom?: "tabs" | "dock" | "none";
  /** The smoky design-system glow behind the top of the screen. */
  backdrop?: boolean;
  /** Pinned to the bottom, e.g. the Dock with the screen's main action. */
  footer?: ReactNode;
  /** For screens that scroll a field into place themselves, e.g. To with its people list. */
  scrollRef?: RefObject<ComponentRef<typeof ScrollView> | null>;
};

const BOTTOM = { tabs: "pb-36", dock: "pb-40", none: "pb-12" };

export function Screen({ header, children, className, bottom = "tabs", backdrop, footer, scrollRef }: ScreenProps) {
  return (
    <View className="flex-1 bg-canvas">
      {backdrop ? <Backdrop /> : null}
      {header}
      <ScrollView ref={scrollRef} className="flex-1" keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets contentContainerClassName={cn("gap-5 pt-1.5", BOTTOM[footer ? "dock" : bottom], className)} keyboardDismissMode="on-drag">
        {children}
      </ScrollView>
      {footer}
    </View>
  );
}
