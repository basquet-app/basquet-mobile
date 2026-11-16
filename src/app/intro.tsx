import { Redirect, useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Backdrop } from "@/components/brand/Backdrop";
import { LogoMark } from "@/components/brand/LogoMark";
import { RiseUp } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useIsGuest } from "@/features/auth/guest";
import { IntroDots } from "@/features/intro/IntroDots";
import { IntroPoints } from "@/features/intro/IntroPoints";
import { markIntroSeen } from "@/features/intro/intro-seen";
import { INTRO_STEPS } from "@/features/intro/intro-steps";
import { track } from "@/lib/observability/analytics";

const STEPS = INTRO_STEPS.length + 1;

// First launch: what Basquet is, two short steps on what it does, and the last step asks you to sign in (or skip and browse). Shown once per phone.
export default function IntroScreen() {
  const router = useRouter();
  const guest = useIsGuest();
  const [step, setStep] = useState(0);
  if (!guest) return <Redirect href="/" />;

  // Either choice on the last step counts as having seen the intro, so it never comes back after signing in.
  const signIn = () => (markIntroSeen(), track("intro_sign_in"), router.replace("/sign-in"));
  const skip = () => (markIntroSeen(), track("intro_skipped"), router.replace("/"));
  const how = INTRO_STEPS[step - 1];
  const last = step === STEPS - 1;

  return (
    <View className="flex-1 bg-canvas">
      <Backdrop />
      <View className="flex-1 justify-center px-6">
        {how ? (
          <IntroPoints key={step} step={how} />
        ) : (
          <View className="gap-4">
            <RiseUp>
              <LogoMark size={52} />
            </RiseUp>
            <RiseUp step={1}>
              <Text className="text-page font-semibold">Many stocks.{"\n"}One tap.</Text>
            </RiseUp>
            <RiseUp step={2}>
              <Text className="text-lead text-ink-2">Pick a basket, put in as little as $5, and own a piece of every stock inside.</Text>
            </RiseUp>
          </View>
        )}
      </View>
      <View className="gap-4 px-6 pb-safe-offset-4">
        <IntroDots step={step} count={STEPS} />
        {/* The row under the button has the same height on every step, so the dots and the main button never move. */}
        <View className="gap-1">
          <Button size="lg" onPress={last ? signIn : () => setStep(step + 1)}>
            {last ? "Sign in with email" : "Next"}
          </Button>
          <View className="h-12 justify-center">
            {last ? (
              <Button variant="ghost" onPress={skip}>
                Skip for now
              </Button>
            ) : (
              <Text className="text-center text-small text-ink-3">Stocks can go down as well as up.</Text>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}
