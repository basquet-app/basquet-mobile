import { Children, Fragment, type ReactNode } from "react";
import { View } from "react-native";
import { Text } from "@/components/ui/Text";
import { cn } from "@/lib/cn";

type ListGroupProps = {
  title?: string;
  footer?: string;
  children: ReactNode;
  className?: string;
};

// iOS inset-grouped list: rows in one rounded card with hairlines between them.
export function ListGroup({ title, footer, children, className }: ListGroupProps) {
  const rows = Children.toArray(children).filter(Boolean);
  return (
    <View className={cn("gap-2 px-4", className)}>
      {title ? <Text className="px-4 text-small font-semibold text-ink-3 uppercase tracking-label">{title}</Text> : null}
      <View className="overflow-hidden rounded-md bg-surface">
        {rows.map((row, i) => (
          <Fragment key={i}>
            {i ? <View className="ml-16 h-px bg-line" /> : null}
            {row}
          </Fragment>
        ))}
      </View>
      {footer ? <Text className="px-4 text-small text-ink-3">{footer}</Text> : null}
    </View>
  );
}
