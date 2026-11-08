import { useState } from "react";
import { Switch } from "@/components/ui/Switch";
import type { IconName } from "@/constants/icons";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export type ToggleItem = { key: string; icon: IconName; title: string; detail: string; on: boolean };

// A section of on/off settings; state is local until there's a backend.
export function ToggleList({ title, description, items }: { title: string; description: string; items: ToggleItem[] }) {
  const [values, setValues] = useState(() => Object.fromEntries(items.map((i) => [i.key, i.on])));
  return (
    <SettingsSection title={title} description={description} hideHead>
      {items.map((i) => (
        <SettingsRow key={i.key} icon={i.icon} title={i.title} detail={i.detail} end={<Switch label={i.title} checked={values[i.key]} onChange={(on) => setValues({ ...values, [i.key]: on })} />} />
      ))}
    </SettingsSection>
  );
}
