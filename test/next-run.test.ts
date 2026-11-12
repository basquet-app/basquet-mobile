import { nextRun } from "@/lib/next-run";

describe("next recurring buy", () => {
  it("is the coming Monday at 14:30 UTC for weekly, never today's passed slot", () => {
    expect(nextRun("weekly", new Date("2026-11-12T10:00:00Z")).toISOString()).toBe("2026-11-16T14:30:00.000Z");
    expect(nextRun("weekly", new Date("2026-11-16T14:30:00Z")).toISOString()).toBe("2026-11-23T14:30:00.000Z");
    expect(nextRun("weekly", new Date("2026-11-16T09:00:00Z")).toISOString()).toBe("2026-11-16T14:30:00.000Z");
  });

  it("is the 1st for monthly, rolling into the next year", () => {
    expect(nextRun("monthly", new Date("2026-12-01T15:00:00Z")).toISOString()).toBe("2027-01-01T14:30:00.000Z");
  });
});
