import { GUEST_MODE_ONLY, useLoginWithEmail } from "@/lib/privy";
import { MissingConfig } from "@/features/auth/MissingConfig";
import { router } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, View } from "react-native";
import { Backdrop } from "@/components/brand/Backdrop";
import { LogoMark } from "@/components/brand/LogoMark";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { LegalNote } from "@/features/auth/LegalNote";
import { track } from "@/lib/observability/analytics";

// Sign in with an email code through Privy (or keep browsing as a guest); a wallet on Base is created for new people behind the scenes.
export default function SignInScreen() {
  return GUEST_MODE_ONLY ? <MissingConfig onBack={() => (router.canGoBack() ? router.back() : router.replace("/"))} /> : <EmailSignIn />;
}

function EmailSignIn() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const { sendCode, loginWithCode, state } = useLoginWithEmail({ onError: (e) => setError(e.message) });
  const busy = state.status === "sending-code" || state.status === "submitting-code";

  const send = async () => {
    setError(undefined);
    await sendCode({ email: email.trim() });
    setSent(true);
  };
  const verify = () => {
    setError(undefined);
    return loginWithCode({ code: code.trim(), email: email.trim() }).then((user) => {
      if (user) track("signed_in");
      return user;
    });
  };

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-canvas">
      <Backdrop />
      <View className="flex-1 justify-center gap-8 px-6">
        <View className="gap-3">
          <LogoMark size={44} />
          <Text className="text-heading font-semibold">{sent ? "Check your email" : "Sign in to Basquet"}</Text>
          <Text className="text-ink-2">{sent ? `We sent a 6-digit code to ${email.trim()}.` : "Baskets of tokenized stocks on Base. We’ll email you a code. No password needed."}</Text>
        </View>
        {sent ? (
          <View className="gap-4">
            <TextField placeholder="6-digit code" value={code} onChangeText={setCode} keyboardType="number-pad" autoFocus maxLength={6} error={error} />
            <Button size="lg" loading={busy} disabled={code.trim().length < 6} onPress={verify}>
              Sign in
            </Button>
            <Button variant="ghost" onPress={() => setSent(false)}>
              Use a different email
            </Button>
          </View>
        ) : (
          <View className="gap-4">
            <TextField placeholder="you@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" autoFocus error={error} />
            <Button size="lg" loading={busy} disabled={!email.includes("@")} onPress={send}>
              Continue
            </Button>
            <Button variant="ghost" onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}>
              Keep browsing
            </Button>
            <LegalNote />
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
