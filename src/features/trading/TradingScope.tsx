import { View } from "react-native";
import { Glass } from "@/components/layout/Glass";
import { Text } from "@/components/ui/Text";
import { TRADING_OFF } from "@/constants/copy";

function ScopeList({ title, items, tone }: { title: string; items: string[]; tone: "can" | "never" }) {
  return (
    <View className="gap-1.5">
      <Text className="text-small font-semibold">{title}</Text>
      {items.map((item) => (
        <View key={item} className="flex-row gap-2">
          <Text className={tone === "can" ? "text-small text-lime" : "text-small text-down"}>{tone === "can" ? "✓" : "✕"}</Text>
          <Text className="flex-1 text-small text-ink-2">{item}</Text>
        </View>
      ))}
    </View>
  );
}

// Exactly what approving lets Basquet's key do from the wallet, and what it never can, before anyone is asked to approve.
export function TradingScope() {
  return (
    <Glass className="w-full gap-3 px-4 py-3.5">
      <ScopeList title="Basquet can" items={TRADING_OFF.can} tone="can" />
      <ScopeList title="Basquet can never" items={TRADING_OFF.never} tone="never" />
      <Text className="text-small text-ink-3">{TRADING_OFF.note}</Text>
    </Glass>
  );
}
