import { View } from "react-native";
import { AllocationBar } from "@/components/charts/AllocationBar";
import { TextField } from "@/components/forms/TextField";
import { Glass } from "@/components/layout/Glass";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import type { AllocationItem } from "@/types/stock";
import { toWeights } from "./draft";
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
  const weights = toWeights(items);
  const split = items.map((it, i) => ({ ...it, weight: weights[i]?.weight ?? 0 }));
  return (
    <View className="gap-4 px-4">
      <TextField label="Name" placeholder="Name your basket" value={name} onChangeText={onName} maxLength={40} autoFocus />
      <TextField label="Description (optional)" placeholder="What ties these stocks together?" value={description} onChangeText={onDescription} maxLength={140} />
      <Glass className="gap-4 p-5">
        <View className="flex-row items-center justify-between">
          <Text className="text-section font-semibold">{items.length} stocks</Text>
          <Button variant="ghost" size="sm" icon="pencil" onPress={onEditStocks}>
            Edit stocks
          </Button>
        </View>
        <AllocationBar items={split} legend={false} />
        <Text className="text-small text-ink-2">Tap − or + to change a stock&apos;s share. It always adds up to 100%.</Text>
      </Glass>
      <WeightStep items={items} onNudge={onNudge} />
    </View>
  );
}
