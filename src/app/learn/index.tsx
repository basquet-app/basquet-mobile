import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { LESSONS } from "@/constants/lessons";

// Short lessons on how Basquet works, each opening on its own page.
export default function LearnScreen() {
  return (
    <Screen header={<AppBar left={<BackButton />} title="Learn" />} bottom="none" className="px-4">
      <Text className="text-ink-2">The basics of baskets, in a minute or two each.</Text>
      <GlassList radius="lg">
        {LESSONS.map((l) => (
          <GlassRow key={l.id} icon={<IconChip icon={l.icon} />} title={l.title} detail={l.summary} href={{ pathname: "/learn/[id]", params: { id: l.id } }} />
        ))}
      </GlassList>
    </Screen>
  );
}
