import { maxBuyAmount, amountHint, sanitizeAmount } from "@/lib/amount";

describe("amount input", () => {
  it("keeps digits and one decimal point, with at most two decimals", () => {
    expect(sanitizeAmount("$1,250.509")).toBe("1250.50");
    expect(sanitizeAmount("12.3.4")).toBe("12.34");
    expect(sanitizeAmount("abc")).toBe("");
  });

  it("stops a buy above your balance", () => {
    expect(amountHint({ value: "200", balance: 140.5 })).toEqual({ text: "That’s more than your $140.50 balance. Lower the amount or deposit more.", error: true });
  });

  it("stops a sell above what you hold, with sell wording", () => {
    expect(amountHint({ value: "500", balance: 300, side: "Sell" })?.text).toBe("You hold $300.00 of this basket. Lower the amount.");
  });

  it("enforces the minimum but not on an empty field", () => {
    expect(amountHint({ value: "2", min: 5 })).toEqual({ text: "The minimum is $5.00.", error: true });
    expect(amountHint({ value: "", min: 5 })).toBeNull();
  });

  it("shows a note, then the available balance, when the amount is fine", () => {
    expect(amountHint({ value: "25", balance: 140.5, note: "Gas-free" })).toEqual({ text: "Gas-free", error: false });
    expect(amountHint({ value: "25", balance: 140.5 })).toEqual({ text: "$140.50 available", error: false });
  });
});

it("uses spendable cents for Max and respects the order limit", () => {
  expect(maxBuyAmount(3.189388)).toBe(3.18);
  expect(maxBuyAmount(4.10)).toBe(4.10);
  expect(maxBuyAmount(0.009999)).toBe(0);
  expect(maxBuyAmount(12_345)).toBe(10_000);
});
