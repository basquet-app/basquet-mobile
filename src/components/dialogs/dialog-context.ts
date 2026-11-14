import { createContext, useContext } from "react";

export type DialogButton = { text: string; style?: "default" | "cancel" | "destructive"; onPress?: () => void };
export type DialogInput = { title: string; message?: string; buttons: DialogButton[] };

export const DialogContext = createContext<(dialog: DialogInput) => void>(() => {});

// The app's own confirm dialog (the design system's status modal), called like Alert.alert so screens swap over one for one.
export function useDialog() {
  return useContext(DialogContext);
}
