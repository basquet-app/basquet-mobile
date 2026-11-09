import { TextInput, View, type TextInputProps } from "react-native";
import { Text } from "@/components/ui/Text";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";

type TextFieldProps = Omit<TextInputProps, "className"> & {
  label?: string;
  hint?: string;
  error?: string;
  className?: string;
};

// The web TextField: label, glass box with a hairline, hint or error under it.
export function TextField({ label, hint, error, className, placeholder, ...input }: TextFieldProps) {
  const message = error ?? hint;
  return (
    <View className={cn("min-w-0 gap-1.5", className)}>
      {label ? <Text className="text-small font-medium text-ink-2">{label}</Text> : null}
      <View className={cn("h-12 justify-center rounded-sm border bg-glass-2 px-4", error ? "border-down" : "border-glass-line")}>
        {/* iOS sometimes skips drawing the native placeholder, so we draw our own (as the Composer does). */}
        {placeholder && !input.value ? (
          <Text pointerEvents="none" className="absolute left-4 text-input text-ink-3">
            {placeholder}
          </Text>
        ) : null}
        <TextInput selectionColor={COLORS.lime} className="font-sans text-input font-normal text-ink" {...input} />
      </View>
      {message ? <Text className={cn("text-caption", error ? "text-down" : "text-ink-2")}>{message}</Text> : null}
    </View>
  );
}
