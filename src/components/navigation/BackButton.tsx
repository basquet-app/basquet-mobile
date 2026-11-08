import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";

// Round glass back button from the Figma app bar.
export function BackButton() {
  const router = useRouter();
  return <Button variant="tertiary" size="md" icon="chevron-left" label="Back" onPress={() => router.back()} className="size-11" />;
}
