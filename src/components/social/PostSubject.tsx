import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import type { PostSubject as Subject, SubjectPreview } from "@/types/social";

type PostSubjectProps = { subject: Subject; preview: SubjectPreview; spark?: number[] };

// The basket or stock a post is about, as an inset card: logos, name, return and trend; taps through.
export function PostSubject({ subject, preview, spark }: PostSubjectProps) {
  const router = useRouter();
  return (
    <Pressable
      disabled={!preview.href}
      onPress={() => {
        tap();
        if (preview.href) router.push(preview.href as Href);
      }}
      className="flex-row items-center gap-3 rounded-md bg-glass-2 p-3 active:opacity-80"
    >
      <Spheres items={preview.items} size={28} />
      <View className="min-w-0 flex-1">
        <Text numberOfLines={1} className="text-control font-semibold">
          {subject.name}
        </Text>
        <Delta value={preview.returnPct} period={preview.period} size="sm" />
      </View>
      {spark ? <Sparkline values={spark} className="h-8 w-16" /> : null}
    </Pressable>
  );
}
