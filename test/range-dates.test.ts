import { rangeLabels } from "@/lib/range-dates";

describe("chart date labels", () => {
  it("count back from today, not a fixed date", () => {
    const nov16 = Date.UTC(2026, 10, 16);
    const labels = rangeLabels("1M", 31, nov16);
    expect(labels[30]).toBe("Today");
    expect(labels[29]).toBe("Nov 15");
    expect(labels[0]).toBe("Oct 17");
  });
});
