import { useState } from "react";
import * as Clipboard from "expo-clipboard";
import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { useToast } from "@/components/toasts/toast-context";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Text } from "@/components/ui/Text";
import { atHandle, shortAddress } from "@/lib/identity";
import { updateProfile, useAccountEmail, useCurrentUser, useWalletAddress } from "@/services/session";
import { useQueryClient } from "@tanstack/react-query";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

// Profile fields with save, then the connected X account and Base wallet.
export function AccountSettings() {
  const toast = useToast();
  const me = useCurrentUser();
  // Privy creates the wallet on first sign-in; until the backend has synced it, there's nothing to copy.
  const wallet = useWalletAddress() ?? "";
  const client = useQueryClient();
  const [saved, setSaved] = useState({ name: me.name, email: useAccountEmail() });
  const [name, setName] = useState(saved.name);
  const [email, setEmail] = useState(saved.email);
  const dirty = name !== saved.name || email !== saved.email;
  return (
    <View className="gap-12">
      <SettingsSection title="Account" hideHead>
        <View className="gap-6 p-4">
          <View className="flex-row items-center gap-4">
            <View>
              <Avatar name={me.name} size="xl" />
              <Button size="sm" icon="pencil" label="Change photo" onPress={() => toast({ kind: "ok", title: "Photo picker is coming soon" })} className="absolute -right-1 -bottom-1 size-7 border-2 border-canvas" />
            </View>
            <View className="min-w-0 flex-1">
              <Text numberOfLines={1} className="text-lead font-semibold">
                {name || me.name}
              </Text>
              <Text className="text-small text-ink-2">{atHandle(me.handle)}</Text>
            </View>
          </View>
          <TextField label="Display name" value={name} onChangeText={setName} />
          <TextField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" hint="We send sign-in codes here." />
          <View className="flex-row items-center justify-end gap-2">
            {dirty ? (
              <Button variant="ghost" size="sm" onPress={() => (setName(saved.name), setEmail(saved.email))}>
                Cancel
              </Button>
            ) : null}
            <Button size="sm" disabled={!dirty || !name.trim()} onPress={() =>
                updateProfile({ name: name.trim() })
                  .then(() => {
                    setSaved({ name, email });
                    client.invalidateQueries({ queryKey: ["me"] });
                    toast({ kind: "ok", title: "Profile saved" });
                  })
                  .catch((e: Error) => toast({ kind: "err", title: "Couldn’t save", description: e.message }))
              }>
              Save changes
            </Button>
          </View>
        </View>
      </SettingsSection>
      <SettingsSection title="Connected" description="Your X account and the wallet that holds your stocks.">
        <SettingsRow icon="x-logo" title="X" detail={atHandle(me.handle)} end={<Tag tone="up">Connected</Tag>} />
        <SettingsRow
          icon="wallet"
          title="Base wallet"
          detail={wallet ? shortAddress(wallet) : "Setting up…"}
          end={
            <Button variant="tertiary" size="sm" icon="copy" onPress={() => (Clipboard.setStringAsync(wallet), toast({ kind: "ok", title: "Wallet address copied" }))} className="h-6.5 px-2.5">
              Copy
            </Button>
          }
        />
      </SettingsSection>
    </View>
  );
}
