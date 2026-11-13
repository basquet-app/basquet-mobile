import { useState } from "react";
import * as Clipboard from "expo-clipboard";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { useToast } from "@/components/toasts/toast-context";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { errorCode } from "@/api/optional";
import { atHandle, shortAddress } from "@/lib/identity";
import { updateProfile, useAccountEmail, useCurrentUser, useWalletAddress } from "@/services/session";
import { useQueryClient } from "@tanstack/react-query";
import { useChangePhoto } from "@/services/photo";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";
import { XAccountRow } from "./XAccountRow";

const HANDLE = /^[a-zA-Z0-9_]{3,20}$/;
const HANDLE_HINT = "3 to 20 letters, numbers or underscores";

// Profile fields with save (only what changed is sent), then the connected X account and Base wallet.
export function AccountSettings() {
  const toast = useToast();
  const router = useRouter();
  const pickPhoto = useChangePhoto();
  const [changingPhoto, setChangingPhoto] = useState(false);
  async function changePhoto() {
    setChangingPhoto(true);
    try {
      if (await pickPhoto()) toast({ kind: "ok", title: "Photo updated" });
    } catch {
      toast({ kind: "err", title: "Couldn’t use that photo. Try another." });
    } finally {
      setChangingPhoto(false);
    }
  }
  const me = useCurrentUser();
  // Privy creates the wallet on first sign-in; until the backend has synced it, there's nothing to copy.
  const wallet = useWalletAddress() ?? "";
  const client = useQueryClient();
  const [saved, setSaved] = useState({ name: me.name, handle: me.handle, email: useAccountEmail() });
  const [name, setName] = useState(saved.name);
  const [handle, setHandle] = useState(saved.handle);
  const [handleError, setHandleError] = useState<string | undefined>();
  const [email, setEmail] = useState(saved.email);
  const next = { name: name.trim(), handle: handle.trim().replace(/^@/, "").toLowerCase() };
  const dirty = next.name !== saved.name || next.handle !== saved.handle || email !== saved.email;
  function save() {
    if (!HANDLE.test(next.handle)) return setHandleError(HANDLE_HINT);
    setHandleError(undefined);
    updateProfile({ ...(next.name !== saved.name ? { name: next.name } : {}), ...(next.handle !== saved.handle ? { handle: next.handle } : {}) })
      .then(() => {
        setSaved({ ...next, email });
        setHandle(next.handle);
        client.invalidateQueries({ queryKey: ["me"] });
        toast({ kind: "ok", title: "Profile saved" });
      })
      .catch((e: Error) => (errorCode(e) === "handle_taken" ? setHandleError("That username is taken. Try another.") : toast({ kind: "err", title: "Couldn’t save", description: e.message })));
  }
  return (
    <View className="gap-12">
      <SettingsSection title="Account" hideHead>
        <View className="gap-6 p-4">
          <View className="flex-row items-center gap-4">
            <View>
              <Avatar name={me.name} src={me.avatar} size="xl" />
              <Button size="sm" icon="pencil" label="Change photo" loading={changingPhoto} onPress={changePhoto} className="absolute -right-1 -bottom-1 size-7 border-2 border-canvas" />
            </View>
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-lead font-semibold">
                {name || me.name}
              </Text>
              <Text className="text-small text-ink-2">{atHandle(saved.handle)}</Text>
            </View>
          </View>
          <TextField label="Display name" value={name} onChangeText={setName} />
          <TextField label="Username" value={handle} onChangeText={setHandle} autoCapitalize="none" autoCorrect={false} error={handleError} hint={HANDLE_HINT} />
          <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" hint="We send sign-in codes here." />
          <View className="flex-row items-center justify-end gap-2">
            {dirty ? (
              <Button variant="ghost" size="sm" onPress={() => (setName(saved.name), setHandle(saved.handle), setEmail(saved.email), setHandleError(undefined))}>
                Cancel
              </Button>
            ) : null}
            <Button size="sm" disabled={!dirty || !next.name} onPress={save}>
              Save changes
            </Button>
          </View>
        </View>
      </SettingsSection>
      <SettingsSection title="Connected" description="Your X account and the wallet that holds your stocks.">
        <XAccountRow />
        <SettingsRow
          icon="wallet"
          title="Base wallet"
          detail={wallet ? shortAddress(wallet) : "Setting up…"}
          end={
            <View className="flex-row items-center gap-2">
              <Button variant="tertiary" size="sm" icon="arrow-up" onPress={() => router.push("/withdraw")} className="h-6.5 px-2.5">
                Withdraw
              </Button>
              <Button variant="tertiary" size="sm" icon="copy" onPress={() => (Clipboard.setStringAsync(wallet), toast({ kind: "ok", title: "Wallet address copied" }))} className="h-6.5 px-2.5">
                Copy
              </Button>
            </View>
          }
        />
      </SettingsSection>
    </View>
  );
}
