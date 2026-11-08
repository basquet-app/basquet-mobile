import { useRouter } from "expo-router";
import { Button } from "@/components/ui/Button";

// Ghost chevron, pulled left so it lines up with the content, as on the web.
export function BackButton() {
  const router = useRouter();
  return <Button variant="ghost" icon="chevron-left" label="Back" onPress={() => router.back()} className="-ml-3" />;
}
