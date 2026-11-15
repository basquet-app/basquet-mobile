import { Redirect, useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { Backdrop } from "@/components/brand/Backdrop";
import { LogoMark } from "@/components/brand/LogoMark";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useIsGuest } from "@/features/auth/guest";
import { LegalNote } from "@/features/auth/LegalNote";
import { IntroPoints } from "@/features/intro/IntroPoints";
import { markIntroSeen } from "@/features/intro/intro-seen";
import { INTRO_STEPS } from "@/features/intro/intro-steps";
import { cn } from "@/lib/cn";
import { track } from "@/lib/observability/analytics";

const STEPS = INTRO_STEPS.length + 1;

// First launch: step one asks you to sign in (or skip and browse), then two short steps on what Basquet does. Shown once per phone.
export default function IntroScreen() {
  const router = useRouter();
  const guest = useIsGuest();
  const [step, setStep] = useState(0);
  if (!guest) return <Redirect href="/" />;

  // Either choice on step one counts as having seen the intro, so it never comes back after signing in.
  const signIn = () => (markIntroSeen(), track("intro_sign_in"), router.replace("/sign-in"));
  const skip = () => (markIntroSeen(), track("intro_skipped"), setStep(1));
  const next = () => (step + 1 < STEPS ? setStep(step + 1) : router.replace("/"));
  const how = INTRO_STEPS[step - 1];

  return (
    <View className="flex-1 bg-canvas">
      <Backdrop />
      <View className="flex-1 justify-center px-6">
        {how ? (
          <IntroPoints key={step} step={how} />
        ) : (
          <View className="gap-3">
            <LogoMark size={52} />
            <Text className="text-page font-semibold">Many stocks.{"\n"}One tap.</Text>
            <Text className="text-lead text-ink-2">Buy baskets of tokenized stocks on Base, from $5. Sign in to buy, gift and build your own.</Text>
          </View>
        )}
      </View>
      <View className="gap-4 px-6 pb-safe-offset-4">
        <View accessibilityLabel={`Step ${step + 1} of ${STEPS}`} className="flex-row justify-center gap-1.5">
          {Array.from({ length: STEPS }, (_, i) => (
            <View key={i} className={cn("h-1.5 rounded-full", i === step ? "w-5 bg-lime" : "w-1.5 bg-glass-3")} />
          ))}
        </View>
        {how ? (
          <>
            <Button size="lg" onPress={next}>
              {step + 1 < STEPS ? "Next" : "Start exploring"}
            </Button>
            <Text className="text-center text-small text-ink-3">Stocks can go down as well as up.</Text>
          </>
        ) : (
          <>
            <Button size="lg" onPress={signIn}>
              Sign in with email
            </Button>
            <Button size="lg" variant="ghost" onPress={skip}>
              Skip for now
            </Button>
            <LegalNote />
          </>
        )}
      </View>
    </View>
  );
}
