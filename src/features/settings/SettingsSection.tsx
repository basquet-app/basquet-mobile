import { Children, Fragment, type ReactNode } from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/Text";

type SettingsSectionProps = {
  title: string;
  description?: string;
  /** Leaves out the heading when the top bar already names the section. */
  hideHead?: boolean;
  children: ReactNode;
};

// Open section: heading straight on the page, rows separated by hairlines that start after the icon.
export function SettingsSection({ title, description, hideHead, children }: SettingsSectionProps) {
  const rows = Children.toArray(children);
  return (
    <View className="gap-1">
      {hideHead ? null : (
      <View className="pb-1">
        <Text className="text-section font-semibold">{title}</Text>
        {description ? <Text className="mt-1 text-small text-ink-2">{description}</Text> : null}
      </View>
      )}
      {rows.map((row, i) => (
        <Fragment key={i}>
          {i > 0 ? <View className="ml-14 h-px bg-line" /> : null}
          {row}
        </Fragment>
      ))}
    </View>
  );
}
