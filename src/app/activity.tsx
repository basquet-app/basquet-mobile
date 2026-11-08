import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { IconChip } from "@/components/ui/IconChip";
import { getPortfolio } from "@/services/portfolio";

// Everything that moved your money, opened from the Menu.
export default function ActivityScreen() {
  return (
    <Screen header={<AppBar left={<BackButton />} title="Activity" />} bottom="none" className="px-4">
      <GlassList radius="lg">
        {getPortfolio().activity.map((item) => (
          <GlassRow key={item.id} icon={<IconChip icon={item.icon} />} title={item.title} detail={item.detail} />
        ))}
      </GlassList>
    </Screen>
  );
}
