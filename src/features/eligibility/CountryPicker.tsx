import { useState } from "react";
import { View } from "react-native";
import { TextField } from "@/components/forms/TextField";
import { GlassList } from "@/components/layout/GlassList";
import { GlassRow } from "@/components/layout/GlassRow";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { COUNTRIES } from "@/constants/countries";

const SHOWN = 5;

// Type to find your country, pick it from a short list; Change clears it.
export function CountryPicker({ value, onChange }: { value?: string; onChange: (code: string | undefined) => void }) {
  const [query, setQuery] = useState("");
  const chosen = COUNTRIES.find(([code]) => code === value);
  if (chosen)
    return (
      <GlassList>
        <GlassRow
          icon="globe"
          title={chosen[1]}
          detail="Where you live"
          end={
            <Button variant="ghost" size="sm" onPress={() => onChange(undefined)}>
              Change
            </Button>
          }
        />
      </GlassList>
    );
  const q = query.trim().toLowerCase();
  const starts = (name: string) => Number(name.toLowerCase().startsWith(q));
  const found = q ? COUNTRIES.filter(([code, name]) => name.toLowerCase().includes(q) || code.toLowerCase() === q) : [];
  const matches = found.sort((a, b) => starts(b[1]) - starts(a[1])).slice(0, SHOWN);
  return (
    // The matches float over what's below (on an opaque backing, since glass is see-through) instead of pushing it down.
    <View className="z-20">
      <TextField label="Where you live" placeholder="Search countries" value={query} onChangeText={setQuery} autoCorrect={false} />
      {matches.length ? (
        <View className="absolute inset-x-0 top-full mt-2 rounded-md bg-canvas">
          <GlassList>
            {matches.map(([code, name]) => (
              <GlassRow
                key={code}
                title={name}
                onPress={() => {
                  onChange(code);
                  setQuery("");
                }}
                end={<Text className="text-small font-semibold text-ink-3">{code}</Text>}
              />
            ))}
          </GlassList>
        </View>
      ) : null}
    </View>
  );
}
