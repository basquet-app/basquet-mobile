import { useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { TextField } from "@/components/forms/TextField";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { guestGated } from "@/features/auth/guest";
import { nudgeWeight, toWeights } from "@/features/builder/draft";
import { WeightStep } from "@/features/builder/WeightStep";
import { useGoBack } from "@/hooks/useGoBack";
import { useBasket } from "@/services/catalog";
import type { Basket } from "@/types/basket";
import { useUpdateWeights } from "@/services/rebalance";

// The maker changes their basket's weights. Holders get a note and choose whether to rebalance; nobody's money moves.
// Waits for the basket, so the editor always starts from its real weights (opened from a link, it isn't loaded yet).
function EditWeightsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const basket = useBasket(id);
  return basket ? <WeightsEditor key={basket.id} basket={basket} /> : null;
}

function WeightsEditor({ basket }: { basket: Basket }) {
  const id = basket.id;
  const save = useUpdateWeights();
  const toast = useToast();
  const goBack = useGoBack();
  const [items, setItems] = useState(basket.allocation);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const changed = toWeights(items).some((w) => w.weight !== Math.round(basket.allocation.find((a) => a.label === w.ticker)?.weight ?? 0));

  async function submit() {
    setBusy(true);
    try {
      await save(id, toWeights(items), note.trim() || undefined);
      toast({ kind: "ok", title: "Weights updated", description: "People who hold this basket have been told. New buys use these weights." });
      goBack();
    } catch (e) {
      toast({ kind: "err", title: "Couldn’t update the weights", description: e instanceof Error ? e.message : undefined });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen
      header={<AppBar left={<BackButton />} title="Edit weights" />}
      footer={
        <Dock>
          <Button size="lg" loading={busy} disabled={!changed} onPress={submit}>
            Save new weights
          </Button>
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <Text className="text-ink-2">Holders get a note and choose whether to rebalance. You can change weights once a day.</Text>
        <WeightStep items={items} onNudge={(ticker, delta) => setItems((now) => nudgeWeight(now, ticker, delta))} />
        <TextField label="What changed (optional)" placeholder="e.g. More AMD after its new chips" value={note} maxLength={200} onChangeText={setNote} />
      </View>
    </Screen>
  );
}

export default guestGated(EditWeightsScreen);
