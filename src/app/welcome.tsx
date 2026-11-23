import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { KeyboardAvoidingView, ScrollView, View } from "react-native";
import { Backdrop } from "@/components/brand/Backdrop";
import { LogoMark } from "@/components/brand/LogoMark";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { EligibilityFields } from "@/features/eligibility/EligibilityFields";
import { canTrade, useConfirmEligibility } from "@/services/eligibility";
import { updateProfile } from "@/services/session";

// Handles are what friends search for and what gifts are sent to: 3 to 20 letters, numbers or underscores.
const HANDLE = /^[a-z0-9_]{3,20}$/;

// After a first sign-in: pick your name and @handle, say where you live, then the app opens.
export default function WelcomeScreen() {
  const client = useQueryClient();
  const confirmEligibility = useConfirmEligibility();
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [country, setCountry] = useState<string | undefined>();
  const [notUsPerson, setNotUsPerson] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);
  const clean = handle.trim().replace(/^@/, "").toLowerCase();

  async function save() {
    setSaving(true);
    setError(undefined);
    try {
      await updateProfile({ name: name.trim(), handle: clean });
      // US persons still get in to browse, follow and post; Buy and Gift explain why they're closed, and can retry this.
      if (country && canTrade(country, notUsPerson)) await confirmEligibility(country).catch(() => false);
      await client.invalidateQueries({ queryKey: ["me"] });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn’t save that.");
      setSaving(false);
    }
  }

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-canvas">
      <Backdrop />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerClassName="grow justify-center gap-8 px-6 pt-safe-offset-6 pb-safe-offset-6">
        <View className="gap-3">
          <LogoMark size={44} />
          <Text className="text-heading font-semibold">Welcome to Basquet</Text>
          <Text className="text-ink-2">Pick the name and username friends will see on your baskets and posts.</Text>
        </View>
        <View className="gap-4">
          <TextField label="Name" placeholder="Your name" value={name} onChangeText={setName} autoFocus />
          <TextField label="Username" placeholder="@username" value={handle} onChangeText={setHandle} autoCapitalize="none" autoCorrect={false} error={error} hint="3 to 20 letters, numbers or underscores" />
          <EligibilityFields country={country} onCountry={setCountry} notUsPerson={notUsPerson} onNotUsPerson={setNotUsPerson} />
          <Button size="lg" loading={saving} disabled={!name.trim() || !HANDLE.test(clean) || !country} onPress={save}>
            Continue
          </Button>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
