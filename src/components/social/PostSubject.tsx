import { Pressable, View } from "react-native";
import { useRouter, type Href } from "expo-router";
import { Sparkline } from "@/components/charts/Sparkline";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { Icon } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import type { PostSubject as Subject, SubjectPreview } from "@/types/social";

// What they did, as a small coloured label: buys in lime, sells in red, copies in grey.
const ACTIONS: Record<string, { icon: IconName; ink: string }> = {
  Bought: { icon: "plus", ink: "text-lime" },
  Sold: { icon: "minus", ink: "text-down" },
  Copied: { icon: "copy", ink: "text-ink-2" },
};

type PostSubjectProps = { action: string; subject: Subject; preview: SubjectPreview; spark?: number[] };

// The basket or stock a post is about, as an inset card: the action label, logos, name, return and trend; taps through.
export function PostSubject({ action, subject, preview, spark }: PostSubjectProps) {
  const router = useRouter();
  const a = ACTIONS[action] ?? ACTIONS.Copied;
  return (
    <Pressable
      disabled={!preview.href}
      onPress={() => {
        tap();
        if (preview.href) router.push(preview.href as Href);
      }}
      className="gap-2.5 rounded-md bg-glass-2 p-3 active:opacity-80"
    >
      <View className="flex-row items-center gap-1.5">
        <Icon name={a.icon} size={14} strokeWidth={2.25} className={a.ink} />
        <Text className={cn("text-caption font-semibold", a.ink)}>{action}</Text>
      </View>
      <View className="flex-row items-center gap-3">
        <Spheres items={preview.items} size={28} />
        <View className="min-w-0 flex-1">
          <Text numberOfLines={1} className="text-control font-semibold">
            {subject.name}
          </Text>
          <Delta value={preview.returnPct} period={preview.period} size="sm" />
        </View>
        {spark ? <Sparkline values={spark} className="h-8 w-16" /> : null}
      </View>
    </Pressable>
  );
}
