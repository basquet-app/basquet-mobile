import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { Switch } from "@/components/ui/Switch";
import { Text } from "@/components/ui/Text";
import type { Draft } from "./draft";

// Last step: name, description and whether others can find and copy it.
export function DetailsStep({ draft, onChange }: { draft: Draft; onChange: (draft: Draft) => void }) {
  return (
    <View className="gap-4">
      <TextField label="Name" value={draft.name} onChangeText={(name) => onChange({ ...draft, name })} />
      <TextField label="Description" placeholder="What ties these stocks together?" value={draft.description} onChangeText={(description) => onChange({ ...draft, description })} />
      <View className="flex-row items-center justify-between gap-3 pt-1">
        <View>
          <Text className="text-control font-semibold">Public</Text>
          <Text className="text-small text-ink-2">Anyone can find and copy it</Text>
        </View>
        <Switch label="Public basket" checked={draft.isPublic} onChange={(isPublic) => onChange({ ...draft, isPublic })} />
      </View>
    </View>
  );
}
