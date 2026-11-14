import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import type { AllocationItem } from "@/types/stock";
import { WeightStep } from "./WeightStep";

type BuildDetailsProps = {
  name: string;
  description: string;
  items: AllocationItem[];
  onName: (v: string) => void;
  onDescription: (v: string) => void;
  onNudge: (ticker: string, delta: number) => void;
  onEditStocks: () => void;
};

// Step two of New basket: what it's called, what ties it together, and how much of each stock.
export function BuildDetails({ name, description, items, onName, onDescription, onNudge, onEditStocks }: BuildDetailsProps) {
  return (
    <View className="gap-4 px-4">
      <TextField label="Name" placeholder="Name your basket" value={name} onChangeText={onName} maxLength={40} autoFocus />
      <TextField label="Description (optional)" placeholder="What ties these stocks together?" value={description} onChangeText={onDescription} maxLength={140} />
      <View className="mt-2 flex-row items-center justify-between">
        <Text className="text-section font-semibold">{items.length} stocks</Text>
        <Button variant="ghost" size="sm" icon="pencil" onPress={onEditStocks}>
          Edit stocks
        </Button>
      </View>
      <WeightStep items={items} onNudge={onNudge} />
    </View>
  );
}
