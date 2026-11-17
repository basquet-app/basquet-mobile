import { isIntraday, pastLabel } from "./chart-ranges";

const DAY = 86_400_000;
const MINUTE = 60_000;

const RANGE_DAYS: Record<string, number> = { "1M": 30, "1Y": 365, ALL: 730 };
const RANGE_MINUTES: Record<string, number> = { "1H": 60, "1D": 1_440 };

const SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const LONG = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const TIME = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
// Noon UTC, so a "2026-10-23" day never shows as the 22nd in any time zone.
const dayAt = (day: string) => Date.parse(`${day.slice(0, 10)}T12:00:00Z`);

// One label per point, spread evenly back from now across the range: times for 1H and 1D, dates for the rest. On 1H and 1D the
// points' own times are used when given, since a range can start late (the first minutes of ticks). `now` is for tests.
export function rangeLabels(range: string, count: number, now = Date.now(), time = TIME, times?: string[]): string[] {
  if (isIntraday(range) && times?.length === count) return times.map((t, i) => (i === count - 1 ? "Now" : time.format(new Date(t))));
  if (isIntraday(range)) {
    const minutes = RANGE_MINUTES[range] ?? 60;
    return Array.from({ length: count }, (_, i) => (i === count - 1 ? "Now" : time.format(now - (count > 1 ? ((count - 1 - i) / (count - 1)) * minutes : 0) * MINUTE)));
  }
  const days = RANGE_DAYS[range] ?? 365;
  const format = days > 365 ? LONG : SHORT;
  // History can start after the range does (a stock listed in October has no year), so dates come from the points when given.
  if (times?.length === count) return times.map((t, i) => (i === count - 1 ? "Today" : format.format(dayAt(t))));
  return Array.from({ length: count }, (_, i) => {
    const daysAgo = count > 1 ? Math.round(((count - 1 - i) / (count - 1)) * days) : 0;
    return i === count - 1 ? "Today" : format.format(now - daysAgo * DAY);
  });
}

// What the change next to a chart covers: "Past 1Y", or "Since Oct 23" when the history starts well after the range does.
export function periodLabel(range: string, times?: string[], now = Date.now()) {
  const first = times?.[0];
  const span = RANGE_DAYS[range];
  if (isIntraday(range) || !first || !span || dayAt(first) <= now - (span - 7) * DAY) return pastLabel(range);
  return `Since ${SHORT.format(dayAt(first))}`;
}
