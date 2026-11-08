import { useCallback, useRef, useState, type ReactNode } from "react";
import Animated, { SlideInUp, SlideOutUp } from "react-native-reanimated";
import { success } from "@/lib/haptics";
import { Toast } from "./Toast";
import { ToastContext, type ToastInput } from "./toast-context";

const SHOW_MS = 3200;

// One toast at a time, dropping from the top like the web on phones.
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<(ToastInput & { id: number }) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = useCallback((next: ToastInput) => {
    if (next.kind === "ok") success();
    clearTimeout(timer.current);
    setToast({ ...next, id: Date.now() });
    timer.current = setTimeout(() => setToast(null), SHOW_MS);
  }, []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      {toast ? (
        <Animated.View key={toast.id} entering={SlideInUp} exiting={SlideOutUp} pointerEvents="none" className="absolute inset-x-0 top-0 px-4 pt-safe">
          <Toast kind={toast.kind} title={toast.title} description={toast.description} />
        </Animated.View>
      ) : null}
    </ToastContext.Provider>
  );
}
