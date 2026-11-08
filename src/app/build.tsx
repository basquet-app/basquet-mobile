import { useState } from "react";
import { ScrollView, View } from "react-native";
import { useRouter } from "expo-router";
import { Spheres } from "@/components/market/Spheres";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { Text } from "@/components/ui/Text";
import { DetailsStep } from "@/features/builder/DetailsStep";
import { addToDraft, MAX_STOCKS, nudgeWeight, removeFromDraft } from "@/features/builder/draft";
import { PickStep } from "@/features/builder/PickStep";
import { WeightStep } from "@/features/builder/WeightStep";
import { simulateRequest } from "@/lib/simulate";
import { getBuilderSeed } from "@/services/catalog";
import type { Stock } from "@/types/stock";

const STEPS = ["Pick stocks", "Set weights", "Name it"];

// The web three-step builder as a sheet: pick, weigh, name.
export default function BuildSheet() {
  const router = useRouter();
  const toast = useToast();
  const seed = getBuilderSeed();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState({ name: "AI Picks & Shovels", description: "The chips, clouds and power behind every model.", isPublic: true, items: seed.items });
  const [creating, setCreating] = useState(false);
  const picked = draft.items.map((i) => i.label);
  const last = step === STEPS.length - 1;
  const blocked = (step === 0 && picked.length < 2) || (last && !draft.name.trim());

  const toggle = (stock: Stock) => setDraft({ ...draft, items: picked.includes(stock.ticker) ? removeFromDraft(draft.items, stock.ticker) : addToDraft(draft.items, stock) });
  async function next() {
    if (!last) return setStep(step + 1);
    setCreating(true);
    await simulateRequest();
    toast({ kind: "ok", title: `${draft.name} is live`, description: draft.isPublic ? "Anyone can find and copy it." : "Only you can see it." });
    router.back();
  }

  return (
    // One scroll view for the whole sheet (form sheets size their first scroll view to the sheet), footer pinned over it.
    <View className="flex-1">
      <ScrollView keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets contentContainerClassName="gap-5 px-6 pt-8 pb-40">
        <View>
          <Kicker>{`Step ${step + 1} of ${STEPS.length}`}</Kicker>
          <Text className="mt-1.5 text-title font-semibold">{STEPS[step]}</Text>
        </View>
        {step === 0 ? <PickStep pool={seed.pool} picked={picked} full={picked.length >= MAX_STOCKS} onToggle={toggle} /> : null}
        {step === 1 ? <WeightStep items={draft.items} onNudge={(t, d) => setDraft({ ...draft, items: nudgeWeight(draft.items, t, d) })} /> : null}
        {step === 2 ? <DetailsStep draft={draft} onChange={setDraft} /> : null}
      </ScrollView>
      <View className="absolute inset-x-0 bottom-0 flex-row items-center justify-between gap-3 border-t border-line bg-surface px-6 pt-4 pb-safe-offset-4">
        {step === 0 ? (
          <View className="min-w-0 flex-row items-center gap-2.5">
            {picked.length ? <Spheres items={draft.items.slice(0, 5)} size={24} /> : null}
            <Text className="text-small text-ink-2">{picked.length < 2 ? "Pick at least 2" : `${picked.length} selected`}</Text>
          </View>
        ) : (
          <Button variant="ghost" icon="chevron-left" onPress={() => setStep(step - 1)}>
            Back
          </Button>
        )}
        <Button disabled={blocked} loading={creating} onPress={next}>
          {last ? "Create basket" : "Next"}
        </Button>
      </View>
    </View>
  );
}
