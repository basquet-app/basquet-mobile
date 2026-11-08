import type { ReactNode } from "react";
import { View } from "react-native";
import { StatusIcon, type StatusKind } from "@/components/ui/StatusIcon";
import { Text } from "@/components/ui/Text";
import type { IconName } from "@/constants/icons";
import { DetailRows, type DetailRow } from "./DetailRows";
import { SheetBody } from "./SheetBody";

type StatusViewProps = {
  kind: StatusKind;
  icon: IconName;
  visual?: ReactNode;
  title: string;
  description: string;
  details?: DetailRow[];
  children?: ReactNode;
  actions: ReactNode;
};

// The web StatusDialog as sheet content: icon, title, line, details, extras, stacked actions.
export function StatusView({ kind, icon, visual, title, description, details, children, actions }: StatusViewProps) {
  return (
    <SheetBody>
      {visual ?? <StatusIcon kind={kind} icon={icon} />}
      <Text className="text-center text-status font-semibold">{title}</Text>
      <Text className="max-w-85 text-center text-ink-2">{description}</Text>
      {details ? <DetailRows rows={details} /> : null}
      {children}
      <View className="mt-2.5 w-full gap-2.5">{actions}</View>
    </SheetBody>
  );
}
