import { Platform, View } from "react-native";
import { AppleMark } from "@/components/brand/AppleMark";
import { GoogleMark } from "@/components/brand/GoogleMark";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { useOAuthSignIn } from "./useOAuthSignIn";

// Apple first and as prominent as Google (App Review 4.8), then an "or" before the email field.
export function OAuthButtons() {
  const { signIn, pending, error } = useOAuthSignIn();
  return (
    <View className="gap-3">
      {Platform.OS === "ios" ? (
        <Button variant="secondary" size="lg" leading={<AppleMark />} loading={pending === "apple"} disabled={!!pending} onPress={() => signIn("apple")}>
          Continue with Apple
        </Button>
      ) : null}
      <Button variant="tertiary" size="lg" leading={<GoogleMark />} loading={pending === "google"} disabled={!!pending} onPress={() => signIn("google")}>
        Continue with Google
      </Button>
      {error ? <Text className="text-small text-down">{error}</Text> : null}
      <View className="flex-row items-center gap-3">
        <View className="h-px flex-1 bg-line" />
        <Text className="text-small text-ink-3">or</Text>
        <View className="h-px flex-1 bg-line" />
      </View>
    </View>
  );
}
