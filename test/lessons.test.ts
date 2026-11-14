import { findLesson, LESSONS } from "@/constants/lessons";

describe("lessons", () => {
  it("covers each topic once, with unique ids and some text", () => {
    expect(LESSONS.map((l) => l.id)).toEqual(["baskets", "tokenized", "buying", "fees", "risks", "recurring", "rebalance", "gifting"]);
    LESSONS.forEach((l) => expect(l.paragraphs.length).toBeGreaterThan(0));
    expect(findLesson("risks")?.title).toBe("Risks");
  });

  it("never promises returns", () => {
    const text = LESSONS.flatMap((l) => l.paragraphs).join(" ").toLowerCase();
    expect(text).not.toMatch(/guarantee|will grow|risk-free/);
  });
});
