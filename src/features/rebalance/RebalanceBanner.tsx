import { Pressable, View } from "react-native";
import { Glyph } from "@/components/ui/Glyph";
import { IconChip } from "@/components/ui/IconChip";
import { Text } from "@/components/ui/Text";

// Short and loud near the top of the basket page: the details open in a sheet, so the page itself stays about the basket.
export function RebalanceBanner({ title, detail, onPress }: { title: string; detail: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${title}. ${detail}`} className="mx-4 flex-row items-center gap-3 rounded-lg border border-amber/40 bg-amber-soft px-4 py-3 active:opacity-80">
      <IconChip icon="swap" size="sm" />
      <View className="min-w-0 flex-1">
        <Text className="text-control font-semibold">{title}</Text>
        <Text className="text-small text-ink-2">{detail}</Text>
      </View>
      <Glyph icon="chevron-right" size={18} className="text-ink-2" />
    </Pressable>
  );
}
