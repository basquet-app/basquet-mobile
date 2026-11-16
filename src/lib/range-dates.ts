import { isIntraday } from "./chart-ranges";

const DAY = 86_400_000;
const MINUTE = 60_000;

const RANGE_DAYS: Record<string, number> = { "1M": 30, "1Y": 365, ALL: 730 };
const RANGE_MINUTES: Record<string, number> = { "1H": 60, "1D": 1_440 };

const SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const LONG = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const TIME = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });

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
  return Array.from({ length: count }, (_, i) => {
    const daysAgo = count > 1 ? Math.round(((count - 1 - i) / (count - 1)) * days) : 0;
    return i === count - 1 ? "Today" : format.format(now - daysAgo * DAY);
  });
}
