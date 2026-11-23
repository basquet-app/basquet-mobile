import { TextInput, View } from "react-native";
import { Icon } from "@/components/ui/Icon";
import { useKeyboardBar } from "@/components/forms/useKeyboardBar";
import { COLORS } from "@/constants/theme";

type SearchFieldProps = {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
  autoFocus?: boolean;
};

// Rounded search input with the web search icon.
export function SearchField({ value, onChange, placeholder, autoFocus }: SearchFieldProps) {
  const keyboard = useKeyboardBar();
  return (
    <View className="h-12 flex-row items-center gap-3 rounded-full border border-glass-line bg-glass-2 px-4">
      <Icon name="search" size={18} className="text-ink-3" />
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={COLORS.ink3}
        selectionColor={COLORS.lime}
        autoFocus={autoFocus}
        autoCorrect={false}
        returnKeyType="search"
        inputAccessoryViewID={keyboard.inputAccessoryViewID}
        className="min-w-0 flex-1 font-sans text-input font-normal text-ink"
      />
      {keyboard.bar}
    </View>
  );
}
