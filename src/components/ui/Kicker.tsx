import { cn } from "@/lib/cn";
import { Text } from "./Text";

// Small uppercase label above a heading.
export function Kicker({ children, className }: { children: string; className?: string }) {
  return <Text className={cn("text-caption font-semibold tracking-label text-lime uppercase", className)}>{children}</Text>;
}
