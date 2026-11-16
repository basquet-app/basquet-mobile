export type Direction = "up" | "down" | "flat";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatUsd(value: number) {
  return usd.format(value);
}

export function formatUsdShort(value: number) {
  return formatUsd(value).replace(/\.00$/, "");
}

export function formatPct(value: number, digits = 2) {
  // Signed after rounding, so a tiny dip reads 0.00%, not −0.00%.
  const shown = Number(value.toFixed(digits));
  const sign = shown > 0 ? "+" : shown < 0 ? "−" : "";
  return `${sign}${Math.abs(shown).toFixed(digits)}%`;
}

export function formatSignedUsd(value: number) {
  return `${value < 0 ? "−" : "+"}${formatUsd(Math.abs(value))}`;
}

export function direction(value: number): Direction {
  if (value > 0) return "up";
  if (value < 0) return "down";
  return "flat";
}

export function splitMoney(value: number) {
  const [whole, cents] = formatUsd(value).split(".");
  return { whole, cents };
}

export function changePct(values: number[]) {
  if (values.length < 2) return 0;
  return (values[values.length - 1] / values[0] - 1) * 100;
}
