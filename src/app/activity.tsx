import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";
import { usePortfolio } from "@/services/portfolio";

// Everything that moved your money, opened from the Menu.
export default function ActivityScreen() {
  const { activity } = usePortfolio();
  return (
    <Screen header={<AppBar left={<BackButton />} title="Activity" />} bottom="none" className="px-4">
      {activity.length ? (
        <GlassList radius="lg">
          {activity.map((item) => (
            <GlassRow key={item.id} icon={<IconChip icon={item.icon} />} title={item.title} detail={item.detail} />
          ))}
        </GlassList>
      ) : (
        // The backend doesn't list past orders yet, so this stays empty until it does.
        <Text className="py-10 text-center text-ink-2">Your buys, sells, gifts and deposits will show up here.</Text>
      )}
    </Screen>
  );
}
