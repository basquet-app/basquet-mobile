import { scrubDeep, scrubText } from "@/lib/observability/scrub";

const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ234";

describe("scrubbing secrets before analytics and error reports", () => {
  it("cuts the code from gift, gifts and claim paths and deep links", () => {
    expect(scrubText(`/claim/${CODE}`)).toBe("/claim/:code");
    expect(scrubText(`/gifts/${CODE}/claim`)).toBe("/gifts/:code/claim");
    expect(scrubText(`basquet://gift/${CODE}`)).toBe("basquet://gift/:code");
    expect(scrubText(`https://app.basquet.trade/gift/${CODE}?ref=x`)).toBe("https://app.basquet.trade/gift/:code?ref=x");
    expect(scrubText(`/sign-in?next=%2Fgift%2F${CODE}`)).toBe("/sign-in?next=%2Fgift%2F:code");
    expect(scrubText(`Gift ${CODE} not found`)).toBe("Gift :code not found");
  });

  it("keeps the sent and received lists and other screens", () => {
    for (const path of ["/gifts/sent", "/gifts/received", "/gifts", "/gift", "/basket/big-tech"]) expect(scrubText(path)).toBe(path);
  });

  it("redacts emails and wallet addresses but not transaction hashes", () => {
    expect(scrubText("hi ana@mail.example.com")).toBe("hi :email");
    expect(scrubText(`0x${"a1".repeat(20)}`)).toBe(":address");
    const hash = `0x${"b2".repeat(32)}`;
    expect(scrubText(hash)).toBe(hash);
  });

  it("walks nested objects and arrays, leaving dates alone", () => {
    const at = new Date();
    expect(scrubDeep({ a: [`/claim/${CODE}`], b: { n: 1 }, at })).toEqual({ a: ["/claim/:code"], b: { n: 1 }, at });
  });
});
