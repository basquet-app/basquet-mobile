import { changePct, direction, formatPct, formatSignedUsd, formatUsd, formatUsdShort, splitMoney } from "@/lib/format";

describe("money and percent formatting", () => {
  it("formats dollars with two decimals and thousands separators", () => {
    expect(formatUsd(24087.83)).toBe("$24,087.83");
    expect(formatUsd(5)).toBe("$5.00");
  });

  it("drops .00 only in the short form", () => {
    expect(formatUsdShort(25)).toBe("$25");
    expect(formatUsdShort(25.5)).toBe("$25.50");
  });

  it("signs percentages with + and a true minus, and leaves zero unsigned", () => {
    expect(formatPct(38.2)).toBe("+38.20%");
    expect(formatPct(-4.12)).toBe("−4.12%");
    expect(formatPct(0)).toBe("0.00%");
    expect(formatPct(1.234, 1)).toBe("+1.2%");
  });

  it("always signs a dollar change", () => {
    expect(formatSignedUsd(4511.65)).toBe("+$4,511.65");
    expect(formatSignedUsd(-12)).toBe("−$12.00");
    expect(formatSignedUsd(0)).toBe("+$0.00");
  });

  it("splits a balance into whole dollars and cents for the dimmed-cents display", () => {
    expect(splitMoney(24087.83)).toEqual({ whole: "$24,087", cents: "83" });
  });
});

describe("change over a series", () => {
  it("is the percent move from the first value to the last", () => {
    expect(changePct([100, 110, 120])).toBeCloseTo(20);
    expect(changePct([200, 150])).toBeCloseTo(-25);
  });

  it("is zero when there is nothing to compare", () => {
    expect(changePct([])).toBe(0);
    expect(changePct([42])).toBe(0);
  });

  it("names the direction of a number", () => {
    expect(direction(3)).toBe("up");
    expect(direction(-3)).toBe("down");
    expect(direction(0)).toBe("flat");
  });
});
