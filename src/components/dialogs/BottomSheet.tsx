import type { ReactNode } from "react";
import { Modal, Pressable, View } from "react-native";
import { StyledBlur } from "@/components/ui/StyledBlur";

type BottomSheetProps = { visible: boolean; onClose: () => void; label: string; children: ReactNode };

// A panel that slides up over a blurred scrim, like the dialog's backdrop; tapping outside closes it.
export function BottomSheet({ visible, onClose, label, children }: BottomSheetProps) {
  return (
    <Modal visible={visible} transparent animationType="slide" statusBarTranslucent onRequestClose={onClose}>
      <Pressable accessibilityLabel="Close" onPress={onClose} className="flex-1 justify-end">
        <StyledBlur intensity={24} tint="dark" className="absolute inset-0" />
        <View className="absolute inset-0 bg-canvas opacity-60" />
        <Pressable onPress={() => undefined} accessibilityLabel={label} className="gap-5 rounded-t-lg border border-glass-line bg-glass-strong px-6 pt-3 pb-safe-offset-6">
          <View className="h-1 w-10 self-center rounded-full bg-ink-3" />
          {children}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
