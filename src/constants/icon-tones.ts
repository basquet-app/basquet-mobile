import type { IconName } from "@/constants/icons";

// Tinted chip colours per kind of event: [chip background, icon colour].
export const ICON_TONES: Partial<Record<IconName, [string, string]>> = {
  plus: ["bg-up-soft", "text-up"],
  repeat: ["bg-up-soft", "text-up"],
  "trend-up": ["bg-up-soft", "text-up"],
  gift: ["bg-violet-soft", "text-violet"],
  "arrow-down-left": ["bg-sky-soft", "text-sky"],
  deposit: ["bg-sky-soft", "text-sky"],
  withdraw: ["bg-amber-soft", "text-amber"],
  users: ["bg-sky-soft", "text-sky"],
  copy: ["bg-sky-soft", "text-sky"],
  swap: ["bg-amber-soft", "text-amber"],
  "arrow-up": ["bg-amber-soft", "text-amber"],
  trophy: ["bg-gold-soft", "text-gold"],
  wallet: ["bg-up-soft", "text-lime"],
  card: ["bg-violet-soft", "text-violet"],
  lock: ["bg-amber-soft", "text-amber"],
  shield: ["bg-up-soft", "text-up"],
  mail: ["bg-sky-soft", "text-sky"],
  sliders: ["bg-violet-soft", "text-violet"],
  zap: ["bg-up-soft", "text-lime"],
  pie: ["bg-up-soft", "text-lime"],
  sparkle: ["bg-up-soft", "text-lime"],
  bell: ["bg-gold-soft", "text-gold"],
  "trend-down": ["bg-down-soft", "text-down"],
  // Sold mirrors bought: the same basket, in the sell colour.
  minus: ["bg-down-soft", "text-down"],
  basket: ["bg-up-soft", "text-lime"],
  globe: ["bg-sky-soft", "text-sky"],
  pencil: ["bg-sky-soft", "text-sky"],
  bookmark: ["bg-gold-soft", "text-gold"],
  search: ["bg-sky-soft", "text-sky"],
  send: ["bg-violet-soft", "text-violet"],
  alert: ["bg-down-soft", "text-down"],
  "smile-plus": ["bg-gold-soft", "text-gold"],
  check: ["bg-up-soft", "text-up"],
  "copy-trade": ["bg-sky-soft", "text-sky"],
  help: ["bg-sky-soft", "text-sky"],
  "log-out": ["bg-down-soft", "text-down"],
};

export const NEUTRAL_TONE: [string, string] = ["bg-glass-2", "text-ink"];
