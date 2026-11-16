import { driftCopy, updateCopy, updateRows } from "@/features/rebalance/rebalance-copy";

const update = { weights: [{ ticker: "SPCX", weightBps: 4500 }, { ticker: "TSLA", weightBps: 3000 }, { ticker: "MSTR", weightBps: 2500 }], previous: [], note: null, createdAt: "2026-11-16T00:00:00Z" };
const current = [
  { ticker: "SPCX", actualBps: 4000, targetBps: 4000 },
  { ticker: "TSLA", actualBps: 3500, targetBps: 3500 },
  { ticker: "MSTR", actualBps: 2500, targetBps: 2500 },
];

describe("rebalance sheet copy", () => {
  it("compares your shares with the maker's new weights", () => {
    const rows = updateRows(current, update);
    expect(rows.find((r) => r.ticker === "SPCX")).toEqual({ ticker: "SPCX", actualBps: 4000, targetBps: 4500 });
    expect(updateCopy("Moonshots", update, rows).title).toBe("Moonshots has new weights");
    expect(updateCopy("Moonshots", { ...update, note: "More rockets" }, rows).body).toContain("“More rockets”");
  });

  it("names the stock that drifted most", () => {
    const rows = [{ ticker: "NVDA", actualBps: 5400, targetBps: 6000 }, { ticker: "MU", actualBps: 4600, targetBps: 4000 }];
    expect(driftCopy("Chip Kings", 600, rows).body).toContain("NVDA is 54% of your basket instead of 60%");
  });
});
