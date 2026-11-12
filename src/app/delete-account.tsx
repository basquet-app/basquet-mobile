import { guestGated } from "@/features/auth/guest";
import { useState } from "react";
import { View } from "react-native";
import { Dock } from "@/components/layout/Dock";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { ApiError } from "@/api/client";
import { SUPPORT_EMAIL } from "@/constants/copy";
import { reasonText } from "@/features/account/delete-reasons";
import { useSignOut } from "@/features/auth/useSignOut";
import { useDeleteAccount } from "@/services/account";

const WORD = "DELETE";

// Typing DELETE is the confirmation; there's no undo, so it shouldn't happen by accident.
function DeleteAccountScreen() {
  const remove = useDeleteAccount();
  const signOut = useSignOut();
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [blockers, setBlockers] = useState<string[]>([]);

  async function confirm() {
    setBusy(true);
    setBlockers([]);
    try {
      await remove();
      await signOut();
    } catch (e) {
      const status = e instanceof ApiError ? e.status : 0;
      if (e instanceof ApiError && e.code === "account_not_empty") setBlockers(reasonText(e.reasons));
      else setBlockers([status === 404 ? `Account deletion isn’t available yet. Email ${SUPPORT_EMAIL}.` : `Couldn’t delete your account. Try again, or email ${SUPPORT_EMAIL}.`]);
      setBusy(false);
    }
  }

  return (
    <Screen
      header={<AppBar left={<BackButton />} title="Delete account" />}
      footer={
        <Dock>
          <Button size="lg" variant="danger" loading={busy} disabled={typed.trim() !== WORD} onPress={confirm}>
            Delete my account
          </Button>
        </Dock>
      }
    >
      <View className="gap-5 px-4">
        <Text className="text-ink-2">This removes your profile, posts, follows, bookmarks and notifications, and signs you out. It can’t be undone.</Text>
        <Text className="text-ink-2">Records of your trades, deposits and gifts are kept, because the law requires it. Your wallet stays yours.</Text>
        <Text className="text-ink-2">You can only delete an account with no baskets, no cash and nothing pending.</Text>
        {blockers.length ? (
          <View className="gap-2 rounded-md bg-glass-2 p-4">
            {blockers.map((b) => (
              <Text key={b} className="text-small text-down">{b}</Text>
            ))}
          </View>
        ) : null}
        <TextField label={`Type ${WORD} to confirm`} accessibilityLabel={`Type ${WORD} to confirm`} value={typed} onChangeText={setTyped} autoCapitalize="characters" autoCorrect={false} />
      </View>
    </Screen>
  );
}

export default guestGated(DeleteAccountScreen);
