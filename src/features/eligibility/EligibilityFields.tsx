import { View } from "react-native";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Switch } from "@/components/ui/Switch";
import { CountryPicker } from "./CountryPicker";

type EligibilityFieldsProps = { country?: string; onCountry: (code: string | undefined) => void; notUsPerson: boolean; onNotUsPerson: (on: boolean) => void };

// Where you live and whether you're a US person: Basquet can't offer trading to US persons.
export function EligibilityFields({ country, onCountry, notUsPerson, onNotUsPerson }: EligibilityFieldsProps) {
  return (
    <View className="gap-3">
      <CountryPicker value={country} onChange={onCountry} />
      <GlassList>
        <GlassRow title="I’m not a US person" detail="Not a US citizen, resident or green card holder" end={<Switch label="I’m not a US person" checked={notUsPerson} onChange={onNotUsPerson} />} />
      </GlassList>
    </View>
  );
}
