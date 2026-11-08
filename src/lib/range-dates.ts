// Fixed "today" for dummy data so server and client render the same labels.
const TODAY = Date.UTC(2026, 10, 7);
const DAY = 86_400_000;

const RANGE_DAYS: Record<string, number> = { "1M": 30, "6M": 182, "1Y": 365, ALL: 730 };

const SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const LONG = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

// One date label per point, spread evenly back from today across the range.
export function rangeLabels(range: string, count: number): string[] {
  const days = RANGE_DAYS[range] ?? 365;
  const format = days > 365 ? LONG : SHORT;
  return Array.from({ length: count }, (_, i) => {
    const daysAgo = count > 1 ? Math.round(((count - 1 - i) / (count - 1)) * days) : 0;
    return i === count - 1 ? "Today" : format.format(TODAY - daysAgo * DAY);
  });
}
