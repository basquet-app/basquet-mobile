import type { ReactNode } from "react";
import { ScrollView } from "react-native";

// A horizontal row of cards that scrolls edge to edge with the page gutter.
export function Carousel({ children }: { children: ReactNode }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3 px-4">
      {children}
    </ScrollView>
  );
}
