import { View } from "react-native";
import { useRouter } from "expo-router";
import { Glass } from "@/components/layout/Glass";
import { Spheres } from "@/components/market/Spheres";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useIsGuest } from "@/features/auth/guest";
import { formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";

// The smallest buy that gets the basket in your hands.
const START_AMOUNT = 5;

// Shown on Home until you own a basket: one tap opens Buy for the featured basket with $5 filled in. Signed out, the button signs you in first.
export function StartCard({ basket }: { basket: Basket }) {
  const router = useRouter();
  const guest = useIsGuest();
  const start = formatUsdShort(START_AMOUNT);
  return (
    <Glass className="mx-4 gap-4 p-5">
      <Spheres items={basket.allocation.slice(0, 4)} size={32} />
      <View className="gap-1">
        <Text className="text-title font-semibold">{`Start with ${start}`}</Text>
        <Text className="text-control text-ink-2">
          Buy a small piece of {basket.allocation.length} stocks in {basket.name}. No network fees, and you can sell any time.
        </Text>
      </View>
      {guest ? (
        <Button onPress={() => router.push("/sign-in")}>Sign in to start</Button>
      ) : (
        <Button onPress={() => router.push({ pathname: "/buy/[id]", params: { id: basket.id, amount: String(START_AMOUNT) } })}>{`Buy ${start} of ${basket.name}`}</Button>
      )}
    </Glass>
  );
}
