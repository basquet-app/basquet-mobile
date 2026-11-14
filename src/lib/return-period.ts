import type { Basket } from "@/types/basket";

const SHORT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const sinceText = (day: string) => `since ${SHORT.format(Date.parse(`${day}T00:00:00Z`))}`;

type Returning = Pick<Basket, "period" | "since" | "hypothetical">;

// "1Y", or "since Aug 5" when the basket's history is shorter than the period, so a 3-month return never reads as a year's.
export const returnPeriod = (b: Returning) => `${b.hypothetical ? "if held " : ""}${b.since ? sinceText(b.since) : b.period}`;
// "past 1Y" / "since Aug 5".
export const pastPeriod = (b: Returning) => (b.since ? sinceText(b.since) : `past ${b.period}`);
// "1Y return" / "Return since Aug 5".
export const returnLabel = (b: Returning) => (b.since ? `Return ${sinceText(b.since)}` : `${b.period} return`);
