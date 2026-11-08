import { useState } from "react";
import { View } from "react-native";
import { useRouter } from "expo-router";
import { AllocationBar } from "@/components/charts/AllocationBar";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { Glass } from "@/components/layout/Glass";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { Text } from "@/components/ui/Text";
import { addToDraft, MAX_STOCKS, nudgeWeight, removeFromDraft, weightPct } from "@/features/builder/draft";
import { PickStep } from "@/features/builder/PickStep";
import { WeightStep } from "@/features/builder/WeightStep";
import { simulateRequest } from "@/lib/simulate";
import { getBuilderSeed } from "@/services/catalog";
import type { Stock } from "@/types/stock";

// Figma New basket: name, how it splits, each stock with its weight, add more, public or not; Create is docked.
export default function BuildScreen() {
  const router = useRouter();
  const toast = useToast();
  const seed = getBuilderSeed();
  const [name, setName] = useState("AI Picks & Shovels");
  const [items, setItems] = useState(seed.items);
  const [isPublic, setPublic] = useState(true);
  const [picking, setPicking] = useState(false);
  const [creating, setCreating] = useState(false);
  const picked = items.map((i) => i.label);
  const split = items.map((it) => ({ ...it, weight: weightPct(items, it) }));

  const toggle = (stock: Stock) => setItems(picked.includes(stock.ticker) ? removeFromDraft(items, stock.ticker) : addToDraft(items, stock));
  async function create() {
    setCreating(true);
    await simulateRequest();
    toast({ kind: "ok", title: `${name} is live`, description: isPublic ? "Anyone can find and copy it." : "Only you can see it." });
    router.back();
  }

  return (
    <Screen
      header={<AppBar left={<BackButton />} title="New basket" />}
      footer={
        <Dock>
          <Button size="lg" disabled={items.length < 2 || !name.trim()} loading={creating} onPress={create}>
            Create basket
          </Button>
        </Dock>
      }
    >
      <View className="gap-4 px-4">
        <TextField label="Name" value={name} onChangeText={setName} />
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
        {picking ? <PickStep pool={seed.pool} picked={picked} full={items.length >= MAX_STOCKS} onToggle={toggle} /> : null}
        <GlassList>
          <GlassRow icon="globe" title="Public" detail="Anyone can see and copy it" end={<Switch label="Public basket" checked={isPublic} onChange={setPublic} />} />
        </GlassList>
      </View>
    </Screen>
  );
}
