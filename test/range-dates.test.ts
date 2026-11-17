import { pastLabel, rangeQuery } from "@/lib/chart-ranges";
import { periodLabel, rangeLabels } from "@/lib/range-dates";

const UTC_TIME = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" });

describe("chart date labels", () => {
  it("count back from today, not a fixed date", () => {
    const nov16 = Date.UTC(2026, 10, 16);
    const labels = rangeLabels("1M", 31, nov16);
    expect(labels[30]).toBe("Today");
    expect(labels[29]).toBe("Nov 15");
    expect(labels[0]).toBe("Oct 17");
  });

  it("use the points' own days when history starts after the range does", () => {
    const nov17 = Date.UTC(2026, 10, 17, 18);
    const days = ["2026-10-23", "2026-10-26", "2026-11-17"];
    expect(rangeLabels("1Y", 3, nov17, undefined, days)).toEqual(["Oct 23", "Oct 26", "Today"]);
    expect(periodLabel("1Y", days, nov17)).toBe("Since Oct 23");
    expect(periodLabel("1M", days, nov17)).toBe("Past 1M");
    expect(periodLabel("1Y", ["2025-11-18", "2026-11-17"], nov17)).toBe("Past 1Y");
  });

  it("are times on 1H and 1D, ending at now", () => {
    const at = Date.UTC(2026, 10, 16, 15, 30);
    const hour = rangeLabels("1H", 61, at, UTC_TIME);
    expect(hour[60]).toBe("Now");
    expect(hour[59]).toBe("3:29 PM");
    expect(hour[0]).toBe("2:30 PM");
    expect(rangeLabels("1D", 289, at, UTC_TIME)[288 - 12]).toBe("2:30 PM");
  });
});

describe("chart ranges", () => {
  it("say what the change covers", () => {
    expect(pastLabel("1H")).toBe("Past hour");
    expect(pastLabel("1D")).toBe("Past day");
    expect(pastLabel("1Y")).toBe("Past 1Y");
  });

  it("refresh only the short ranges while open", () => {
    expect(rangeQuery("1H")).toMatchObject({ refetchInterval: 60_000 });
    expect(rangeQuery("1M")).toEqual({});
  });
});

describe("intraday labels from the points' own times", () => {
  it("use each point's time when the range started late", () => {
    const times = ["2026-11-16T15:27:00.000Z", "2026-11-16T15:28:00.000Z", "2026-11-16T15:29:00.000Z"];
    expect(rangeLabels("1H", 3, Date.UTC(2026, 10, 16, 15, 29), UTC_TIME, times)).toEqual(["3:27 PM", "3:28 PM", "Now"]);
  });
});
