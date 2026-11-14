import { guestGated } from "@/features/auth/guest";
import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { AllocationBar } from "@/components/charts/AllocationBar";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { Glass } from "@/components/layout/Glass";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { addToDraft, MAX_STOCKS, nudgeWeight, removeFromDraft, seedDraft, toWeights } from "@/features/builder/draft";
import { PickStep } from "@/features/builder/PickStep";
import { WeightStep } from "@/features/builder/WeightStep";
import { errorStatus } from "@/api/optional";
import { success } from "@/lib/haptics";
import { stockPool, useCreateBasket } from "@/services/builder";
import { useStocks } from "@/services/catalog";
import type { Stock } from "@/types/stock";

// Figma New basket: name, idea, how it splits, each stock with its weight, add more; Create is docked and opens the new basket.
function BuildScreen() {
  const router = useRouter();
  const toast = useToast();
  const stocks = useStocks();
  const create = useCreateBasket();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [items, setItems] = useState(() => seedDraft(stockPool(stocks, [])));
  const [picking, setPicking] = useState(false);
  const [creating, setCreating] = useState(false);
  const picked = items.map((i) => i.label);
  const weights = toWeights(items);
  const split = items.map((it, i) => ({ ...it, weight: weights[i].weight }));

  const toggle = (stock: Stock) => setItems(picked.includes(stock.ticker) ? removeFromDraft(items, stock.ticker) : addToDraft(items, stock));
  async function save() {
    setCreating(true);
    try {
      const basket = await create({ name: name.trim(), description: description.trim(), weights });
      success();
      toast({ kind: "ok", title: `${basket.name} is live`, description: "Anyone can find, buy and copy it." });
      router.replace(`/basket/${basket.id}`);
    } catch (e) {
      const description = errorStatus(e) === 404 ? "Building baskets isn’t available yet." : e instanceof Error ? e.message : undefined;
      toast({ kind: "err", title: "Couldn’t create the basket", description });
      setCreating(false);
    }
  }

  return (
    <Screen
      header={<AppBar left={<BackButton />} title="New basket" />}
      footer={
        <Dock>
          <Button size="lg" disabled={items.length < 2 || !name.trim()} loading={creating} onPress={save}>
            Create basket
          </Button>
        </Dock>
      }
    >
      <View className="gap-4 px-4">
        <TextField label="Name" placeholder="Name your basket" value={name} onChangeText={setName} maxLength={40} />
        <TextField label="Description (optional)" placeholder="What ties these stocks together?" value={description} onChangeText={setDescription} maxLength={140} />
        <Glass className="gap-4 p-5">
          <View className="flex-row items-center justify-between">
            <Text className="text-section font-semibold">{items.length} stocks</Text>
            <Text className="text-small text-ink-2">100% allocated</Text>
          </View>
          <AllocationBar items={split} legend={false} />
        </Glass>
        <WeightStep items={items} onNudge={(t, d) => setItems(nudgeWeight(items, t, d))} />
        <Button variant="tertiary" icon={picking ? "check" : "plus"} onPress={() => setPicking(!picking)}>
          {picking ? "Done adding" : "Add a stock"}
        </Button>
        {picking ? <PickStep pool={stockPool(stocks, picked)} picked={picked} full={items.length >= MAX_STOCKS} onToggle={toggle} /> : null}
      </View>
    </Screen>
  );
}

export default guestGated(BuildScreen);
