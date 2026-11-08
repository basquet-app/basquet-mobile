import { useState } from "react";
import { Pressable, View } from "react-native";
import { EyeIcon } from "@/components/ui/EyeIcon";
import { Money } from "@/components/ui/Money";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { DeltaPill } from "./DeltaPill";

type PortfolioHeaderProps = { label?: string; value: number; change: number; changePct: number; period: string };

// The top of Home and Portfolio: total with dimmed cents, an eye to hide it, and the change as a pill.
export function PortfolioHeader({ label = "Total balance", value, change, changePct, period }: PortfolioHeaderProps) {
  const [hidden, setHidden] = useState(false);
  return (
    <View className="gap-2 px-4">
      <View className="flex-row items-center gap-1">
        <Text className="text-control font-medium text-ink-2">{label}</Text>
        <Pressable
          accessibilityLabel={hidden ? "Show balance" : "Hide balance"}
          onPress={() => {
            tap();
            setHidden(!hidden);
          }}
          className="size-8 items-center justify-center rounded-full active:bg-glass-2"
        >
          <EyeIcon closed={hidden} />
        </Pressable>
      </View>
      {hidden ? <Text className="text-display-xl font-semibold">$******</Text> : <Money value={value} size="display-xl" />}
      <DeltaPill pct={changePct} amount={change} period={period} />
    </View>
  );
}
