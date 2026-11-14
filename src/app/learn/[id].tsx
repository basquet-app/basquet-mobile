import { useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { Screen } from "@/components/layout/Screen";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Text } from "@/components/ui/Text";
import { findLesson } from "@/constants/lessons";

// One lesson: its title, then a few short paragraphs.
export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = findLesson(id);
  if (!lesson) return null;
  return (
    <Screen backdrop header={<AppBar left={<BackButton />} />} bottom="none" className="gap-6 px-4">
      <Text className="text-page font-semibold">{lesson.title}</Text>
      <View className="gap-4">
        {lesson.paragraphs.map((p) => (
          <Text key={p} className="text-lead text-ink-2">
            {p}
          </Text>
        ))}
      </View>
    </Screen>
  );
}
