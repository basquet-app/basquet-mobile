import type { ReactNode } from "react";
import { View } from "react-native";
import { GlassList } from "@/components/layout/GlassList";
import { Text } from "@/components/ui/Text";

type SettingsSectionProps = {
  title: string;
  description?: string;
  /** Leaves out the heading when the top bar already names the section. */
  hideHead?: boolean;
  children: ReactNode;
};

// A heading over a Figma glass list of rows.
export function SettingsSection({ title, description, hideHead, children }: SettingsSectionProps) {
  return (
    <View className="gap-3">
      {hideHead ? null : (
      <View className="pb-1">
        <Text className="text-section font-semibold">{title}</Text>
        {description ? <Text className="mt-1 text-small text-ink-2">{description}</Text> : null}
      </View>
      )}
      <GlassList radius="lg">{children}</GlassList>
    </View>
  );
}
