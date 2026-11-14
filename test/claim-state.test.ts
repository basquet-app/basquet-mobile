import { claimState } from "@/features/gifts/claim-state";
import { redirectSystemPath } from "@/app/+native-intent";
import type { GiftDto } from "@/api/types";

const gift = (over: Partial<GiftDto> = {}): GiftDto => ({
  id: "g1", code: "ABC", from: { name: "Rohan", handle: "rohan" }, to: null, amount: "5.00", basketId: "big-tech", basketName: "Big Tech",
  message: null, status: "pending", expiresAt: "", createdAt: "", orderId: null, ...over,
});

describe("claimState", () => {
  it("covers missing, claimed and gone links", () => {
    expect(claimState(undefined, null)).toBe("missing");
    expect(claimState(gift({ status: "claimed" }), null)).toBe("claimed");
    expect(claimState(gift({ status: "expired" }), { handle: "nia" })).toBe("gone");
  });
  it("asks guests to sign in, and knows the sender and the named recipient", () => {
    expect(claimState(gift(), null)).toBe("guest");
    expect(claimState(gift(), { handle: "rohan" })).toBe("yours");
    expect(claimState(gift({ to: { name: "Nia", handle: "nia" } }), { handle: "aya" })).toBe("someone-else");
    expect(claimState(gift({ to: { name: "Nia", handle: "nia" } }), { handle: "nia" })).toBe("ready");
    expect(claimState(gift(), { handle: "aya" })).toBe("ready");
  });
});

describe("app links", () => {
  it("maps gift and basket links to app screens, anything else home", () => {
    expect(redirectSystemPath({ path: "https://app.basquet.trade/gift/AB12", initial: true })).toBe("/claim/AB12");
    expect(redirectSystemPath({ path: "https://app.basquet.trade/baskets/big-tech", initial: false })).toBe("/basket/big-tech");
    expect(redirectSystemPath({ path: "https://app.basquet.trade/portfolio", initial: false })).toBe("/");
    expect(redirectSystemPath({ path: "/deposit", initial: false })).toBe("/deposit");
  });
});
