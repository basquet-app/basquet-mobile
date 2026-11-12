import { APP_URL } from "@/constants/env";
import { basketUrl, giftUrl, xIntentUrl } from "@/lib/share";

describe("share links", () => {
  it("builds basket and gift links", () => {
    expect(basketUrl("chip-kings")).toBe(`${APP_URL}/baskets/chip-kings`);
    expect(giftUrl("abc")).toBe(`${APP_URL}/gift/abc`);
  });

  it("fills X's composer with encoded text and link", () => {
    expect(xIntentUrl("Just bought Coffee & Code", basketUrl("coffee-and-code"))).toBe(
      `https://x.com/intent/post?text=Just%20bought%20Coffee%20%26%20Code&url=${encodeURIComponent(`${APP_URL}/baskets/coffee-and-code`)}`,
    );
  });
});
