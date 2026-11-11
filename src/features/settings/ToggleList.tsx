import { useState, type ReactNode } from "react";
import { Switch } from "@/components/ui/Switch";
import type { IconName } from "@/constants/icons";
import { SettingsRow } from "./SettingsRow";
import { SettingsSection } from "./SettingsSection";

export type ToggleItem = { key: string; icon: IconName; title: string; detail: string; on: boolean };

type ToggleListProps = { title: string; description: string; items: ToggleItem[]; children?: ReactNode };

// A section of on/off settings, after any rows passed in; these toggles are local until there's a backend for them.
export function ToggleList({ title, description, items, children }: ToggleListProps) {
  const [values, setValues] = useState(() => Object.fromEntries(items.map((i) => [i.key, i.on])));
  return (
    <SettingsSection title={title} description={description} hideHead>
      {children}
      {items.map((i) => (
        <SettingsRow key={i.key} icon={i.icon} title={i.title} detail={i.detail} end={<Switch label={i.title} checked={values[i.key]} onChange={(on) => setValues({ ...values, [i.key]: on })} />} />
      ))}
    </SettingsSection>
  );
}
