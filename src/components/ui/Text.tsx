import { Text as RNText, type TextProps } from "react-native";
import { cn } from "@/lib/cn";

// Every string in the app goes through this so Inter and the ink colour apply (RN doesn't inherit fonts).
export function Text({ className, ...props }: TextProps & { className?: string }) {
  return <RNText className={cn("font-sans text-body text-ink", className)} {...props} />;
}
