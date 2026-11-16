import { groupMarks, tradeMarks } from "@/lib/trade-marks";

describe("chart trade marks", () => {
  const days = ["2026-11-10", "2026-11-11", "2026-11-12"];

  it("mark buys B, sells S and gifts G on their day", () => {
    const marks = tradeMarks(days, [
      { day: "2026-11-10", side: "gift" },
      { day: "2026-11-11", side: "buy" },
      { day: "2026-11-11", side: "sell" },
    ]);
    expect(marks.map((m) => `${m.index}${m.label}`)).toEqual(["0G", "1B", "1S"]);
  });

  it("place by time on 1H and 1D, and skip trades before the range", () => {
    const times = ["2026-11-16T15:00:00.000Z", "2026-11-16T15:01:00.000Z", "2026-11-16T15:02:00.000Z"];
    const marks = tradeMarks(times, [
      { day: "2026-11-16", side: "buy", at: "2026-11-16T15:00:30.000Z" },
      { day: "2026-11-15", side: "sell", at: "2026-11-15T10:00:00.000Z" },
    ]);
    expect(marks).toEqual([{ index: 1, label: "B", tone: "buy" }]);
  });
});

describe("grouping marks", () => {
  it("joins marks on neighbouring points into one group at the latest, one per side", () => {
    const x = (i: number) => i * 2;
    const marks = groupMarks(
      [
        { index: 100, label: "B", tone: "buy" },
        { index: 102, label: "B", tone: "buy" },
        { index: 103, label: "S", tone: "sell" },
        { index: 10, label: "G", tone: "gift" },
      ],
      x,
      30,
    );
    expect(marks).toEqual([
      { index: 10, label: "G", tone: "gift" },
      { index: 103, label: "B", tone: "buy" },
      { index: 103, label: "S", tone: "sell" },
    ]);
  });
});

describe("short ranges that started late", () => {
  it("pin a trade from inside the range but before the first price to the first point", () => {
    const times = ["2026-11-16T19:06:00.000Z", "2026-11-16T19:07:00.000Z"];
    const trade = { day: "2026-11-16", side: "buy" as const, at: "2026-11-16T10:00:00.000Z" };
    expect(tradeMarks(times, [trade], "2026-11-15T19:07:00.000Z")).toEqual([{ index: 0, label: "B", tone: "buy" }]);
    expect(tradeMarks(times, [trade], "2026-11-16T18:07:00.000Z")).toEqual([]);
  });
});
