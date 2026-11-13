import { useGoBack } from "@/hooks/useGoBack";
import { guestGated } from "@/features/auth/guest";
import { useState } from "react";
import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { EligibilityFields } from "@/features/eligibility/EligibilityFields";
import { errorCode } from "@/api/optional";
import { canTrade, useConfirmEligibility } from "@/services/eligibility";

// Opened from the blocked state on Buy or Gift: confirm where you live to start trading.
function EligibilityScreen() {
  const goBack = useGoBack();
  const toast = useToast();
  const confirm = useConfirmEligibility();
  const [country, setCountry] = useState<string | undefined>();
  const [notUsPerson, setNotUsPerson] = useState(false);
  const [saving, setSaving] = useState(false);
  const allowed = canTrade(country, notUsPerson);

  async function save() {
    if (!country) return;
    setSaving(true);
    try {
      await confirm(country);
      toast({ kind: "ok", title: "You’re all set", description: "Buying and gifts are open." });
      goBack();
    } catch (e) {
      toast({ kind: "err", title: errorCode(e) === "not_eligible" ? "Trading isn’t available for US persons" : "Couldn’t save that", description: e instanceof Error ? e.message : undefined });
      setSaving(false);
    }
  }

  return (
    <Screen
      header={<AppBar left={<BackButton />} title="Where you live" />}
      footer={
        <Dock>
          <Button size="lg" loading={saving} disabled={!allowed} onPress={save}>
            Confirm
          </Button>
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <Text className="text-ink-2">Basquet can offer trading outside the US to people who aren’t US persons.</Text>
        <EligibilityFields country={country} onCountry={setCountry} notUsPerson={notUsPerson} onNotUsPerson={setNotUsPerson} />
        {country === "US" ? <Text className="text-small text-down">Trading isn’t available in the United States.</Text> : null}
      </View>
    </Screen>
  );
}

export default guestGated(EligibilityScreen);
