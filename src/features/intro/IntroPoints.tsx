import { View } from "react-native";
import { RiseUp } from "@/components/motion/Reveal";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import type { IntroStep } from "./intro-steps";

// One "how it works" step: a heading and three points, each with its duotone chip, sliding up one after another.
export function IntroPoints({ step }: { step: IntroStep }) {
  return (
    <View className="gap-6">
      <RiseUp>
        <Text className="text-heading font-semibold">{step.title}</Text>
      </RiseUp>
      <View className="gap-5">
        {step.points.map((p, i) => (
          <RiseUp key={p.title} step={i + 1} className="flex-row items-center gap-4">
            <IconChip icon={p.icon} />
            <View className="min-w-0 flex-1 gap-0.5">
              <Text className="text-control font-semibold">{p.title}</Text>
              <Text className="text-small text-ink-2">{p.detail}</Text>
            </View>
          </RiseUp>
        ))}
      </View>
    </View>
  );
}
