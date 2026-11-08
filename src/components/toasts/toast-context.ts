import { createContext, useContext } from "react";

export type ToastInput = { kind: "ok" | "err"; title: string; description?: string };

export const ToastContext = createContext<(toast: ToastInput) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}
