import { Pressable } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import type { PostSubject as Subject, SubjectPreview } from "@/types/social";

// One line under a post: logos, "Bought Chip Kings" and its return; taps through to the basket.
export function PostSubject({ action, subject, preview }: { action: string; subject: Subject; preview: SubjectPreview }) {
  const router = useRouter();
  return (
    <Pressable
      disabled={!preview.href}
      onPress={() => {
        tap();
        if (preview.href) router.push(preview.href as Href);
      }}
      className="max-w-full flex-row items-center gap-2 self-start active:opacity-70"
    >
      <Spheres items={preview.items} size={20} />
      <Text numberOfLines={1} className="shrink text-small text-ink-2">
        {action} <Text className="text-small font-semibold">{subject.name}</Text>
      </Text>
      <Delta value={preview.returnPct} size="sm" />
    </Pressable>
  );
}
