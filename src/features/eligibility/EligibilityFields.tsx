import { useRouter } from "expo-router";
import { View } from "react-native";
import { Checkbox } from "@/components/forms/Checkbox";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Button } from "@/components/ui/Button";
import { CountryPicker } from "./CountryPicker";

type EligibilityFieldsProps = { country?: string; onCountry: (code: string | undefined) => void; notUsPerson: boolean; onNotUsPerson: (on: boolean) => void };

const STATEMENT = "I’m not a US person";

// Where you live and whether you're a US person: Basquet can't offer trading to US persons. It's a statement you confirm,
// so it's a checkbox (the whole row ticks it), with the reason one tap away.
export function EligibilityFields({ country, onCountry, notUsPerson, onNotUsPerson }: EligibilityFieldsProps) {
  const router = useRouter();
  return (
    <View className="gap-3">
      <CountryPicker value={country} onChange={onCountry} />
      <GlassList>
        <GlassRow
          title={STATEMENT}
          detail="Not a US citizen, resident or green card holder"
          icon={<Checkbox label={STATEMENT} checked={notUsPerson} onChange={onNotUsPerson} />}
          onPress={() => onNotUsPerson(!notUsPerson)}
          end={<View />}
        />
      </GlassList>
      <Button variant="ghost" size="sm" className="self-start" onPress={() => router.push("/learn/tokenized")}>
        Why we ask
      </Button>
    </View>
  );
}
