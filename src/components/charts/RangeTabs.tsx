import { View } from "react-native";
import { Chip } from "@/components/ui/Chip";

type RangeTabsProps = {
  ranges: string[];
  value: string;
  onChange: (range: string) => void;
};

export function RangeTabs({ ranges, value, onChange }: RangeTabsProps) {
  return (
    <View className="flex-row gap-2">
      {ranges.map((r) => (
        <Chip key={r} selected={r === value} onPress={() => onChange(r)} className="h-8 px-3.5">
          {r}
        </Chip>
      ))}
    </View>
  );
}
