import { basketUrl, giftUrl, xIntentUrl } from "@/lib/share";

describe("share links", () => {
  it("builds basket and gift links", () => {
    expect(basketUrl("chip-kings")).toBe("https://basquet.app/baskets/chip-kings");
    expect(giftUrl("abc")).toBe("https://basquet.app/gift/abc");
  });

  it("fills X's composer with encoded text and link", () => {
    expect(xIntentUrl("Just bought Coffee & Code", basketUrl("coffee-and-code"))).toBe(
      "https://x.com/intent/post?text=Just%20bought%20Coffee%20%26%20Code&url=https%3A%2F%2Fbasquet.app%2Fbaskets%2Fcoffee-and-code",
    );
  });
});
