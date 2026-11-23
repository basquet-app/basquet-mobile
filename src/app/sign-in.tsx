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
import { OAuthButtons } from "@/features/auth/OAuthButtons";
import { ResendCode } from "@/features/auth/ResendCode";
import { signInErrorMessage } from "@/features/auth/sign-in-error";
import { track } from "@/lib/observability/analytics";

// Sign in with Apple, Google or an email code through Privy (or keep browsing as a guest); a wallet on Base is created for new people behind the scenes.
export default function SignInScreen() {
  return GUEST_MODE_ONLY ? <MissingConfig onBack={() => (router.canGoBack() ? router.back() : router.replace("/"))} /> : <EmailSignIn />;
}

function EmailSignIn() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const fail = (e: unknown) => setError(signInErrorMessage(e));
  const { sendCode, loginWithCode, state } = useLoginWithEmail({ onError: fail });
  const busy = state.status === "sending-code" || state.status === "submitting-code";

  const send = async () => {
    setError(undefined);
    try {
      await sendCode({ email: email.trim() });
      setSent(true);
      return true;
    } catch (e) {
      fail(e);
      return false;
    }
  };
  const verify = async () => {
    setError(undefined);
    try {
      const user = await loginWithCode({ code: code.trim(), email: email.trim() });
      if (user) track("signed_in");
    } catch (e) {
      fail(e);
    }
  };
  const changeEmail = () => {
    setError(undefined);
    setCode("");
    setSent(false);
  };

  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-canvas">
      <Backdrop />
      <View className="flex-1 justify-center gap-8 px-6">
        <View className="gap-3">
          <LogoMark size={44} />
          <Text className="text-heading font-semibold">{sent ? "Check your email" : "Sign in to Basquet"}</Text>
          <Text className="text-ink-2">{sent ? `We sent a 6-digit code to ${email.trim()}.` : "Baskets of tokenized stocks on Base. Use Apple, Google or your email. No password needed."}</Text>
        </View>
        {sent ? (
          <View className="gap-4">
            {/* oneTimeCode lets iOS offer the code from Mail or Messages above the keyboard. */}
            <TextField placeholder="6-digit code" value={code} onChangeText={setCode} keyboardType="number-pad" textContentType="oneTimeCode" autoComplete="one-time-code" autoFocus maxLength={6} error={error} onSubmitEditing={() => code.trim().length >= 6 && void verify()} />
            <Button size="lg" loading={busy} disabled={code.trim().length < 6} onPress={verify}>
              Sign in
            </Button>
            <ResendCode onResend={send} />
            <Button variant="ghost" onPress={changeEmail}>
              Use a different email
            </Button>
          </View>
        ) : (
          <View className="gap-4">
            <OAuthButtons />
            <TextField placeholder="you@email.com" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" error={error} returnKeyType="next" onSubmitEditing={() => email.includes("@") && void send()} />
            <Button size="lg" loading={busy} disabled={!email.includes("@")} onPress={send}>
              Continue
            </Button>
            <Button variant="ghost" onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}>
              Continue without sign in
            </Button>
            <LegalNote />
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}
