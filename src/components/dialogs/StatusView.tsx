import type { ReactNode } from "react";
import { View } from "react-native";
import { Backdrop } from "@/components/brand/Backdrop";
import { StatusIcon, type StatusKind } from "@/components/ui/StatusIcon";
import { Text } from "@/components/ui/Text";
import { Pop, Rise } from "@/components/motion/Reveal";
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

// Result screen (sent, added, processing), centred on the backdrop like sign-in: icon, title, line, details, extras, actions.
export function StatusView({ kind, icon, visual, title, description, details, children, actions }: StatusViewProps) {
  return (
    <View className="flex-1 bg-canvas pt-safe">
    <Backdrop />
    <SheetBody className="grow justify-center pt-12">
      <Pop>{visual ?? <StatusIcon kind={kind} icon={icon} />}</Pop>
      <Rise step={1} className="items-center gap-3">
        <Text className="text-center text-status font-semibold">{title}</Text>
        <Text className="max-w-85 text-center text-ink-2">{description}</Text>
      </Rise>
      {details ? (
        <Rise step={2} className="w-full">
          <DetailRows rows={details} />
        </Rise>
      ) : null}
      {children}
      <Rise step={3} className="mt-2.5 w-full gap-2.5">
        {actions}
      </Rise>
    </SheetBody>
    </View>
  );
}
