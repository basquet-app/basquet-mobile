import type { ReactNode } from "react";
import { View } from "react-native";
import { cn } from "@/lib/cn";
import { AskMark } from "./AskMark";

// User messages sit in a glass bubble on the right; Ask's replies run open beside its mark.
export function AskBubble({ role, children }: { role: "user" | "assistant"; children: ReactNode }) {
  const user = role === "user";
  return (
    <View className={cn("flex-row items-start gap-3 px-5", user && "justify-end")}>
      {user ? null : <AskMark />}
      <View className={cn("max-w-bubble min-w-0 shrink", user ? "rounded-md rounded-br-lg border border-glass-line bg-glass-2 px-4 py-3" : "flex-1 gap-4 pt-1")}>{children}</View>
    </View>
  );
}
