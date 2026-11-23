import type { ReactNode } from "react";
import { TextInput, View, type TextInputProps } from "react-native";
import { Text } from "@/components/ui/Text";
import { COLORS } from "@/constants/theme";
import { cn } from "@/lib/cn";
import { useKeyboardBar } from "@/components/forms/useKeyboardBar";

type TextFieldProps = Omit<TextInputProps, "className"> & {
  label?: string;
  hint?: string;
  error?: string;
  className?: string;
  /** Shown but not editable, e.g. the sign-in email, which only changes through sign-in. */
  readOnly?: boolean;
  /** Floats right under the box over what follows, e.g. suggestions; give the field a fixed z-20 so it sits above later fields. */
  overlay?: ReactNode;
};

// The web TextField: label, glass box with a hairline, hint or error under it.
export function TextField({ label, hint, error, className, placeholder, readOnly, overlay, ...input }: TextFieldProps) {
  const message = error ?? hint;
  const submit = input.onSubmitEditing;
  const keyboard = useKeyboardBar(submit ? () => submit({} as Parameters<typeof submit>[0]) : undefined);
  return (
    <View className={cn("min-w-0 gap-1.5", className)}>
      {label ? <Text className="text-small font-medium text-ink-2">{label}</Text> : null}
      <View className={cn("z-10 h-12 justify-center rounded-sm border px-4", readOnly ? "bg-glass" : "bg-glass-2", error ? "border-down" : "border-glass-line")}>
        {/* iOS sometimes skips drawing the native placeholder, so we draw our own (as the Composer does). */}
        {placeholder && !input.value ? (
          <Text pointerEvents="none" className="absolute left-4 text-input text-ink-3">
            {placeholder}
          </Text>
        ) : null}
        <TextInput accessibilityLabel={label ?? placeholder} selectionColor={COLORS.lime} editable={!readOnly} inputAccessoryViewID={keyboard.inputAccessoryViewID} className={cn("font-sans text-input font-normal", readOnly ? "text-ink-2" : "text-ink")} {...input} />
        {overlay ? <View className="absolute -inset-x-px top-full mt-1.5">{overlay}</View> : null}
      </View>
      {keyboard.bar}
      {message ? <Text className={cn("text-caption", error ? "text-down" : "text-ink-2", overlay ? "opacity-0" : null)}>{message}</Text> : null}
    </View>
  );
}
