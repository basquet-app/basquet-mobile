import { View } from "react-native";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";

// Stands in for the balance when it couldn't be loaded.
export function LoadFailed({ label, onRetry }: { label: string; onRetry: () => void }) {
  return (
    <View className="items-start gap-2 px-4">
      <Text className="text-control font-medium text-ink-2">{label}</Text>
      <Text className="text-display-xl font-semibold text-ink-3">$--.--</Text>
      <Text className="text-small text-ink-2">Couldn’t load your balance. Your money is safe.</Text>
      <Button size="sm" variant="secondary" onPress={onRetry}>
        Try again
      </Button>
    </View>
  );
}
