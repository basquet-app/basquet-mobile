import { Children, Fragment, type ReactNode } from "react";
import { View } from "react-native";
import { Glass } from "./Glass";

// Rows in one glass card with hairlines between them (the Figma `glass list`).
export function GlassList({ children, radius = "md", className }: { children: ReactNode; radius?: "md" | "lg"; className?: string }) {
  const rows = Children.toArray(children).filter(Boolean);
  return (
    <Glass radius={radius} className={className}>
      {rows.map((row, i) => (
        <Fragment key={i}>
          {i > 0 ? <View className="h-px bg-line" /> : null}
          {row}
        </Fragment>
      ))}
    </Glass>
  );
}
