import { useEffect, useState } from "react";
import { useReducedMotion } from "react-native-reanimated";
import { Text } from "@/components/ui/Text";

const MS = 600;

// A number that eases up to its value once, for the amount you spent (never a gain, so it reads as a receipt, not a win).
export function CountUp({ value, format, className }: { value: number; format: (n: number) => string; className?: string }) {
  const still = useReducedMotion();
  const [shown, setShown] = useState(still ? value : 0);
  useEffect(() => {
    if (still) return;
    const start = Date.now();
    let frame = 0;
    const step = () => {
      const t = Math.min(1, (Date.now() - start) / MS);
      setShown(value * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, still]);
  return <Text className={className}>{format(still ? value : shown)}</Text>;
}
