import { useGoBack } from "@/hooks/useGoBack";
import { Button } from "@/components/ui/Button";

// Round glass back button from the Figma app bar.
// onPress replaces going back a screen, for a step inside one screen (review → form).
export function BackButton({ onPress }: { onPress?: () => void } = {}) {
  const goBack = useGoBack();
  return <Button variant="tertiary" size="md" icon="chevron-left" label="Back" onPress={onPress ?? goBack} className="size-11" />;
}
