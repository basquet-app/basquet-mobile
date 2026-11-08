import { View } from "react-native";
import { LogoMark } from "@/components/brand/LogoMark";
import { Text } from "@/components/ui/Text";
import { splitMoney } from "@/lib/format";

type GiftCardProps = { from: string; to?: string; amount: number; basketName: string; message?: string; eyebrow: string };

// The lime gift card as the friend will see it: amount, who sent which basket, the note, and its status.
export function GiftCard({ from, to, amount, basketName, message, eyebrow }: GiftCardProps) {
  const { whole, cents } = splitMoney(amount);
  return (
    <View className="gap-2 rounded-lg bg-lime p-5">
      <View className="flex-row items-center gap-2">
        <LogoMark size={22} dark />
        <Text className="text-small font-medium text-on-lime opacity-70">{eyebrow}</Text>
      </View>
      <Text className="text-display-xl font-semibold text-on-lime">
        {whole}
        <Text className="text-display-xl font-semibold text-on-lime opacity-50">.{cents}</Text>
      </Text>
      <Text className="text-control text-on-lime">
        @{from} sent you {whole}.{cents} of <Text className="text-control font-semibold text-on-lime">{basketName}</Text>.
      </Text>
      {message ? <Text className="text-control text-on-lime opacity-70">“{message}”</Text> : null}
      {to ? <Text className="mt-1 text-control font-semibold text-on-lime">Waiting for {to} to claim</Text> : null}
    </View>
  );
}
