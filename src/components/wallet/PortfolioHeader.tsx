import { useState } from "react";
import { Pressable, View } from "react-native";
import { EyeIcon } from "@/components/ui/EyeIcon";
import { Money } from "@/components/ui/Money";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { BalanceChange } from "./BalanceChange";
import { LoadFailed } from "./LoadFailed";

type PortfolioHeaderProps = {
  label?: string;
  value: number;
  change: number;
  changePct: number;
  /** Set when the balance couldn't be loaded: shows that instead of a $0.00 that isn't true. */
  onRetry?: () => void;
};

// The top of Home and Portfolio: total with dimmed cents, an eye to hide it, and the change as on the web (trend icon and percent, dollar change muted).
export function PortfolioHeader({ label = "Total balance", value, change, changePct, onRetry }: PortfolioHeaderProps) {
  const [hidden, setHidden] = useState(false);
  if (onRetry) return <LoadFailed label={label} onRetry={onRetry} />;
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
      {/* The change is your baskets against what you paid for them, so it covers all time, not today. */}
      <BalanceChange value={changePct} amount={change} period="all time" />
    </View>
  );
}
