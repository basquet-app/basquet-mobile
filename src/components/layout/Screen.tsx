import type { ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { cn } from "@/lib/cn";

type ScreenProps = {
  /** The pinned top bar (MainAppBar or AppBar). */
  header: ReactNode;
  children: ReactNode;
  className?: string;
  /** Leaves room for the floating tab bar or a docked action bar. */
  bottom?: "tabs" | "dock" | "none";
};

const BOTTOM = { tabs: "pb-32", dock: "pb-40", none: "pb-12" };

export function Screen({ header, children, className, bottom = "tabs" }: ScreenProps) {
  return (
    <View className="flex-1 bg-canvas">
      {header}
      <ScrollView className="flex-1" contentContainerClassName={cn("gap-8 pt-2", BOTTOM[bottom], className)} keyboardDismissMode="on-drag">
        {children}
      </ScrollView>
    </View>
  );
}
