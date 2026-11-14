import { View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

export type StepState = "done" | "now" | "todo";

const DOT: Record<StepState, string> = {
  done: "bg-lime",
  now: "border-2 border-lime",
  todo: "bg-glass-2",
};

// Dots joined by a line that turns lime as each step finishes.
export function ProgressSteps({ steps }: { steps: { label: string; state: StepState }[] }) {
  return (
    <View className="w-full gap-0.5">
      {steps.map((step, i) => (
        <View key={step.label} className="flex-row items-center gap-3 px-1 py-2.5">
          {i < steps.length - 1 ? <View className={cn("absolute top-9 left-4 h-5 w-px", step.state === "done" ? "bg-lime" : "bg-line")} /> : null}
          <View className={cn("size-6 items-center justify-center rounded-full", DOT[step.state])}>
            {step.state === "done" ? <Icon name="check" size={14} strokeWidth={2.4} className="text-on-lime" /> : step.state === "now" ? <View className="size-2 rounded-full bg-lime" /> : null}
          </View>
          <Text className={cn("text-control", step.state === "todo" && "text-ink-3")}>{step.label}</Text>
        </View>
      ))}
    </View>
  );
}
