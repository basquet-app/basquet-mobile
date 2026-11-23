import { screen } from "@testing-library/react-native";
import { api } from "@/api/client";
import { toActivity } from "@/api/mappers";
import { activityHref } from "@/features/activity/ActivityRow";
import { EarningDetail } from "@/features/activity/EarningDetail";
import { creatorFeeBpsFor, creatorFeeOf, formatFee } from "@/lib/creator-fee";
import { renderWithData } from "./render";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
jest.mock("expo-web-browser", () => ({ openBrowserAsync: jest.fn() }));
jest.mock("expo-clipboard", () => ({ setStringAsync: jest.fn() }));
(api as jest.Mock).mockResolvedValue({ stocks: [], baskets: [], items: [] });

const leo = { name: "Leo", handle: "leo" };
const basket = { curator: leo, creatorFee: { bps: 50 } };

describe("creator fee", () => {
  it("takes 0.5% out of a buy of someone else's basket, rounded down like the backend", () => {
    expect(creatorFeeOf(basket, "nia", 20)).toEqual({ bps: 50, amount: 0.1, handle: "leo" });
    expect(creatorFeeOf(basket, "nia", 25)?.amount).toBe(0.125);
    expect(creatorFeeOf(basket, "nia", 5.01)?.amount).toBe(0.02505);
  });

  it("charges the maker nothing, and nothing where the backend sends no fee", () => {
    expect(creatorFeeOf(basket, "leo", 20)).toBeNull();
    // A gift from the maker carries no fee, whoever claims it.
    expect(creatorFeeOf(basket, "nia", 20, "leo")).toBeNull();
    expect(creatorFeeBpsFor(basket, "nia", "rohan")).toBe(50);
    expect(creatorFeeBpsFor(basket, "leo")).toBe(0);
    expect(creatorFeeBpsFor({ curator: leo, creatorFee: null }, "nia")).toBe(0);
    expect(creatorFeeBpsFor({ curator: leo }, "nia")).toBe(0);
  });

  it("shows an earning as incoming, in its own detail screen", async () => {
    const item = toActivity({ id: "fee:abc", kind: "creator_fee", title: "Earned from Leo Chips", detail: "Creator fee", amount: "0.10", href: "/basket/x", txHash: null, createdAt: new Date().toISOString() });
    expect(item).toMatchObject({ icon: "sparkle", incoming: true });
    expect(activityHref(item)).toBe("/activity/fee%3Aabc");
    await renderWithData(<EarningDetail item={item} />);
    expect(screen.getByText("Leo Chips")).toBeTruthy();
    expect(screen.getByText("0.10 USDC")).toBeTruthy();
  });

  it("shows a fraction of a cent exactly, never rounded up", () => {
    expect(formatFee(0.025)).toBe("$0.025");
    expect(formatFee(0.10)).toBe("$0.10");
    expect(formatFee(0.02505)).toBe("$0.025");
    expect(formatFee(0.125)).toBe("$0.125");
  });
});
