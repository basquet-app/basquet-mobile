import { guestGated } from "@/features/auth/guest";
import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { SwipeButton } from "@/components/ui/SwipeButton";
import { Text } from "@/components/ui/Text";
import { BasketCreated } from "@/features/builder/BasketCreated";
import { BuildDetails } from "@/features/builder/BuildDetails";
import { addToDraft, MAX_STOCKS, nudgeWeight, removeFromDraft, toWeights } from "@/features/builder/draft";
import { PickStep } from "@/features/builder/PickStep";
import { ApiError } from "@/api/client";
import { errorStatus } from "@/api/optional";
import { useDialog } from "@/components/dialogs/dialog-context";
import { success } from "@/lib/haptics";
import { stockPool, useCreateBasket } from "@/services/builder";
import { useStocks } from "@/services/catalog";
import type { Basket } from "@/types/basket";
import type { AllocationItem, Stock } from "@/types/stock";

const MIN_STOCKS = 2;

// New basket in two steps: pick from every stock (search on top), then name it and set each stock's share. Swipe to create, then share its card.
function BuildScreen() {
  const router = useRouter();
  const toast = useToast();
  const dialog = useDialog();
  const stocks = useStocks();
  const create = useCreateBasket();
  const [step, setStep] = useState<"pick" | "details">("pick");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [items, setItems] = useState<AllocationItem[]>([]);
  const [creating, setCreating] = useState(false);
  const [made, setMade] = useState<Basket | null>(null);
  const picked = items.map((i) => i.label);

  const toggle = (stock: Stock) => setItems(picked.includes(stock.ticker) ? removeFromDraft(items, stock.ticker) : addToDraft(items, stock));
  async function save() {
    setCreating(true);
    try {
      const basket = await create({ name: name.trim(), description: description.trim(), weights: toWeights(items) });
      success();
      setMade(basket);
    } catch (e) {
      setCreating(false);
      // Same stocks, same weights as a basket that exists: offer that one instead of a duplicate.
      if (e instanceof ApiError && e.code === "basket_exists") {
        const existing = { id: String(e.details.basketId ?? ""), name: String(e.details.basketName ?? "That basket") };
        return dialog({
          title: "This basket already exists",
          message: `${existing.name} has exactly these stocks and weights. Buy that one, or change a weight to make yours different.`,
          buttons: [
            { text: `Open ${existing.name}`, onPress: () => router.replace(`/basket/${existing.id}`) },
            { text: "Change weights", style: "cancel" },
          ],
        });
      }
      const description = errorStatus(e) === 404 ? "Building baskets isn’t available yet." : e instanceof Error ? e.message : undefined;
      toast({ kind: "err", title: "Couldn’t create the basket", description });
    }
  }

  if (made) return <BasketCreated basket={made} onOpen={() => router.replace(`/basket/${made.id}`)} />;
  const picking = step === "pick";
  return (
    <Screen
      header={<AppBar left={picking ? <BackButton /> : <BackButton onPress={() => setStep("pick")} />} title={picking ? "Pick stocks" : "Name and weights"} />}
      footer={
        <Dock>
          {picking ? (
            <Button size="lg" disabled={items.length < MIN_STOCKS} onPress={() => setStep("details")}>
              {items.length < MIN_STOCKS ? `Pick at least ${MIN_STOCKS} stocks` : `Next · ${items.length} stocks`}
            </Button>
          ) : (
            <SwipeButton disabled={!name.trim()} loading={creating} onConfirm={save} label={name.trim() ? "Swipe to create basket" : "Name your basket first"} />
          )}
        </Dock>
      }
    >
      {picking ? (
        <View className="gap-2 px-4">
          <Text className="text-small text-ink-2">{`Choose ${MIN_STOCKS} to ${MAX_STOCKS}. You set how much of each next.`}</Text>
          <PickStep pool={stockPool(stocks, [])} picked={picked} full={items.length >= MAX_STOCKS} onToggle={toggle} />
        </View>
      ) : (
        <BuildDetails
          name={name}
          description={description}
          items={items}
          onName={setName}
          onDescription={setDescription}
          onNudge={(t, d) => setItems(nudgeWeight(items, t, d))}
          onEditStocks={() => setStep("pick")}
        />
      )}
    </Screen>
  );
}

export default guestGated(BuildScreen);
