import { Pressable, View } from "react-native";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Icon } from "@/components/ui/Icon";
import { Radio } from "@/components/ui/Radio";
import { Text } from "@/components/ui/Text";
import { PAYMENT_METHODS, type PaymentMethod, type PaymentMethodId } from "@/constants/payment-methods";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";

type PaymentMethodListProps = {
  methods?: PaymentMethod[];
  value: PaymentMethodId;
  onChange: (id: PaymentMethodId) => void;
};

export function PaymentMethodList({ methods = PAYMENT_METHODS, value, onChange }: PaymentMethodListProps) {
  return (
    <View className="w-full overflow-hidden rounded-md border border-glass-line bg-glass-2">
      {methods.map((m, i) => (
        <Pressable
          key={m.id}
          accessibilityRole="radio"
          accessibilityState={{ checked: m.id === value }}
          onPress={() => {
            tap();
            onChange(m.id);
          }}
          className={cn("min-h-15 flex-row items-center gap-3 px-4 py-2.5 active:bg-glass-3", i > 0 && "border-t border-line")}
        >
          <View className="size-10 items-center justify-center rounded-full border border-glass-line bg-glass-2">
            {m.icon ? <Icon name={m.icon} /> : <BrandIcon name="apple" />}
          </View>
          <View className="min-w-0 flex-1">
            <Text numberOfLines={1} className="text-lead font-semibold">
              {m.title}
            </Text>
            <Text numberOfLines={1} className="text-small text-ink-2">
              {m.detail}
            </Text>
          </View>
          <Radio checked={m.id === value} />
        </Pressable>
      ))}
    </View>
  );
}
