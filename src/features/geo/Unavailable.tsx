import { StatusView } from "@/components/dialogs/StatusView";
import { Button } from "@/components/ui/Button";
import { SUPPORT_EMAIL } from "@/constants/copy";
import { useContactSupport } from "@/hooks/useContactSupport";
import type { Location } from "@/services/geo";

// Hermes doesn't have Intl.DisplayNames on every platform; the code is fine when it doesn't.
function countryName(code: string) {
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

// The whole app is closed where tokenized stocks aren't offered, or when we can't tell where you are.
export function Unavailable({ location, onRetry }: { location: Location; onRetry: () => void }) {
  const contactSupport = useContactSupport();
  const unknown = location.reason !== "blocked";
  const detected = location.country ? `Detected: ${countryName(location.country)}. ` : "";
  return (
    <StatusView
      kind="warn"
      icon="globe"
      title={unknown ? "We couldn’t confirm where you are" : "Basquet isn’t available in your country"}
      description={
        unknown
          ? "Tokenized stocks are only offered in some countries, so we check your location first. Turn off any VPN or proxy and try again."
          : `Tokenized stocks aren’t offered where you are, including to anyone in the US. ${detected}`
      }
      actions={
        <>
          <Button size="lg" onPress={onRetry}>
            Try again
          </Button>
          <Button size="lg" variant="ghost" onPress={contactSupport}>
            Contact support
          </Button>
        </>
      }
    />
  );
}
