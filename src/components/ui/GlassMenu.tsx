import { useRef, useState, type ComponentRef } from "react";
import { Modal, Pressable, View, useWindowDimensions } from "react-native";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { tap } from "@/lib/haptics";
import { Button } from "./Button";
import { GlassSurface } from "./GlassSurface";
import { Icon } from "./Icon";
import { Text } from "./Text";

export type MenuItem = { label: string; icon: IconName; onPress: () => void; danger?: boolean };

type GlassMenuProps = { items: MenuItem[]; label: string; variant?: "tertiary" | "ghost"; className?: string };

// The design-system ⋯ menu: a glass panel that drops under the button, in place of the native action sheet.
export function GlassMenu({ items, label, variant = "tertiary", className }: GlassMenuProps) {
  const { width } = useWindowDimensions();
  const anchor = useRef<ComponentRef<typeof View>>(null);
  const [place, setPlace] = useState<{ top: number; right: number } | null>(null);
  const open = () => anchor.current?.measureInWindow((x, y, w, h) => setPlace({ top: y + h + 8, right: width - x - w }));
  return (
    <View ref={anchor} collapsable={false}>
      <Button variant={variant} size={variant === "ghost" ? "sm" : "md"} icon="more" label={label} onPress={open} className={className} />
      <Modal transparent visible={place != null} animationType="fade" onRequestClose={() => setPlace(null)}>
        <Pressable accessibilityLabel="Close menu" className="flex-1" onPress={() => setPlace(null)}>
          {/* Placed from the measured button, so it can't be a static class. */}
          <View style={place ?? undefined} className="absolute w-60 overflow-hidden rounded-lg py-1.5">
            <GlassSurface shape="rounded" tint="#0b0c09B3" />
            {items.map((it) => (
              <Pressable
                key={it.label}
                onPress={() => {
                  tap();
                  setPlace(null);
                  it.onPress();
                }}
                className="flex-row items-center gap-3 px-4 py-3 active:bg-glass-2"
              >
                <Icon name={it.icon} size={18} className={it.danger ? "text-down" : "text-ink-2"} />
                <Text className={cn("text-control font-medium", it.danger && "text-down")}>{it.label}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
