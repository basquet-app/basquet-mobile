import * as WebBrowser from "expo-web-browser";
import { Text } from "@/components/ui/Text";
import { PRIVACY_URL, TERMS_URL } from "@/constants/legal";

export function LegalNote() {
  return (
    <Text className="text-center text-small text-ink-3">
      By continuing you agree to the{" "}
      <Text className="text-small text-ink-2 underline" onPress={() => WebBrowser.openBrowserAsync(TERMS_URL)}>Terms</Text> and{" "}
      <Text className="text-small text-ink-2 underline" onPress={() => WebBrowser.openBrowserAsync(PRIVACY_URL)}>Privacy policy</Text>.
    </Text>
  );
}
