import { useState, type ReactNode } from "react";
import { Modal, Pressable, View } from "react-native";
import { CheckDraw } from "@/components/motion/CheckDraw";
import { Button } from "@/components/ui/Button";
import { StyledBlur } from "@/components/ui/StyledBlur";
import { Text } from "@/components/ui/Text";
import { DialogContext, type DialogButton, type DialogInput } from "./dialog-context";

// The first plain action is the main one (lime); a destructive one is red; the rest are glass; Cancel is quiet and last.
function variantOf(button: DialogButton, main: DialogButton | undefined) {
  if (button.style === "destructive") return "danger" as const;
  if (button.style === "cancel") return "ghost" as const;
  return button === main ? ("primary" as const) : ("tertiary" as const);
}

// Shows one dialog at a time over a blurred scrim; tapping outside or Cancel closes it.
export function DialogProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<DialogInput | null>(null);
  const close = () => setDialog(null);
  const buttons = dialog ? [...dialog.buttons.filter((b) => b.style !== "cancel"), ...dialog.buttons.filter((b) => b.style === "cancel")] : [];
  const main = buttons.find((b) => !b.style || b.style === "default");
  return (
    <DialogContext.Provider value={setDialog}>
      {children}
      <Modal visible={!!dialog} transparent animationType="fade" statusBarTranslucent onRequestClose={close}>
        <Pressable accessibilityLabel="Close" onPress={close} className="flex-1 items-center justify-center px-6">
          <StyledBlur intensity={24} tint="dark" className="absolute inset-0" />
          <View className="absolute inset-0 bg-canvas opacity-60" />
          {dialog ? (
            <Pressable onPress={() => undefined} accessibilityRole="alert" className="w-full max-w-100 items-center gap-3.5 overflow-hidden rounded-lg border border-glass-line bg-glass-strong px-7 pt-9 pb-6">
              {dialog.success ? <CheckDraw /> : null}
              <Text className="text-center text-status font-semibold">{dialog.title}</Text>
              {dialog.message ? <Text className="text-center text-body text-ink-2">{dialog.message}</Text> : null}
              <View className="mt-2 w-full gap-2.5">
                {buttons.map((b) => (
                  <Button key={b.text} size="lg" variant={variantOf(b, main)} className="w-full" onPress={() => (close(), b.onPress?.())}>
                    {b.text}
                  </Button>
                ))}
              </View>
            </Pressable>
          ) : null}
        </Pressable>
      </Modal>
    </DialogContext.Provider>
  );
}
