import { Stack } from "expo-router";
import { LARGE_HEADER } from "@/constants/navigation";

// Each tab gets its own stack so it can show a native large title.
export function TabStack({ title }: { title: string }) {
  return <Stack screenOptions={{ ...LARGE_HEADER, title }} />;
}
