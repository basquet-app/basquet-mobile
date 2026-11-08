import { useState } from "react";
import { Pressable, View } from "react-native";
import { Text } from "@/components/ui/Text";

type AskAnswerProps = { takeaway?: string; points?: string[]; paragraphs: string[] };

// Takeaway first, then a few points; the longer explanation waits behind "Show more".
export function AskAnswer({ takeaway, points, paragraphs }: AskAnswerProps) {
  const [open, setOpen] = useState(false);
  if (!takeaway) return paragraphs.map((p, i) => <Text key={i}>{p}</Text>);
  return (
    <>
      <Text className="font-semibold">{takeaway}</Text>
      {points?.length ? (
        <View className="gap-1.5">
          {points.map((p) => (
            <View key={p} className="flex-row gap-2.5">
              <View className="mt-2.5 size-1.5 rounded-full bg-ink-3" />
              <Text className="flex-1 text-ink-2">{p}</Text>
            </View>
          ))}
        </View>
      ) : null}
      {paragraphs.length ? (
        open ? (
          paragraphs.map((p, i) => (
            <Text key={i} className="text-ink-2">
              {p}
            </Text>
          ))
        ) : (
          <Pressable onPress={() => setOpen(true)} hitSlop={8} className="self-start">
            <Text className="font-semibold text-lime">Show more</Text>
          </Pressable>
        )
      ) : null}
    </>
  );
}
