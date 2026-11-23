import { fireEvent, screen } from "@testing-library/react-native";
import { api } from "@/api/client";
import type { OrderDto } from "@/api/types";
import { activityHref } from "@/features/activity/ActivityRow";
import { OrderDetail } from "@/features/activity/OrderDetail";
import { WithdrawalDetail } from "@/features/activity/TransferDetail";
import { parseActivityId } from "@/features/activity/useActivityDetail";
import { toActivity } from "@/api/mappers";
import { renderWithData } from "./render";
import { mockPush } from "./setup";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
jest.mock("expo-web-browser", () => ({ openBrowserAsync: jest.fn() }));
jest.mock("expo-clipboard", () => ({ setStringAsync: jest.fn() }));
(api as jest.Mock).mockResolvedValue({ stocks: [], baskets: [], items: [] });

const HASH = `0x${"ab".repeat(32)}`;
const ORDER: OrderDto = {
  id: "8f3k2a1c-0000-4000-8000-000000000001",
  kind: "buy",
  basketId: "everyday-tech",
  amount: "25.00",
  filled: "25.00",
  status: "filled",
  failureReason: null,
  txHash: HASH,
  createdAt: new Date(2026, 10, 21, 14, 14).toISOString(),
  updatedAt: new Date(2026, 10, 21, 14, 15).toISOString(),
  legs: [
    { ticker: "NVDA", side: "buy", amount: "15.00", shares: "0.082372", price: "182.10" },
    { ticker: "AAPL", side: "buy", amount: "10.00", shares: null, price: null },
  ],
};

describe("activity detail", () => {
  it("opens orders, withdrawals and deposits in their own screen, and gifts in Gifts", () => {
    const base = { title: "x", detail: "Completed", amount: "1.00", createdAt: new Date().toISOString() };
    expect(activityHref(toActivity({ ...base, id: "order:abc", kind: "buy", href: "/basket/x" }))).toBe("/activity/order%3Aabc");
    expect(activityHref(toActivity({ ...base, id: "gift:abc:sent", kind: "gift_sent", href: "/gifts" }))).toBe("/gifts");
    expect(parseActivityId("deposit%3A42")).toEqual({ id: "deposit:42", type: "deposit", ref: "42" });
  });

  it("shows a filled buy with its times, fee, total and each stock's shares and price", async () => {
    await renderWithData(<OrderDetail order={ORDER} fallbackLine="Bought Everyday Tech" />);
    expect(screen.getByText("Completed")).toBeTruthy();
    expect(screen.getByText("Nov 21, 2:15 PM")).toBeTruthy();
    expect(screen.getByText("$0.00 · paid by Basquet")).toBeTruthy();
    expect(screen.queryByText("Creator fee")).toBeNull();
    expect(screen.getByText("What you got")).toBeTruthy();
    expect(screen.getByText("0.0824 shares · avg $182.10")).toBeTruthy();
    // A stock that hasn't filled yet says so instead of showing zeros.
    expect(screen.getByText("AAPL · Waiting to fill")).toBeTruthy();
    fireEvent.press(screen.getByText("Buy again"));
    expect(mockPush).toHaveBeenCalledWith("/buy/everyday-tech");
  });

  it("shows the maker's fee on a buy of someone else's basket", async () => {
    await renderWithData(<OrderDetail order={{ ...ORDER, fee: { amount: "0.13", bps: 50, recipient: { handle: "leo" } } }} fallbackLine="Bought Everyday Tech" />);
    expect(screen.getByText("Creator fee")).toBeTruthy();
    expect(screen.getByText("$0.13 · to @leo")).toBeTruthy();
  });

  it("shows a processing order without Filled or Buy again", async () => {
    await renderWithData(<OrderDetail order={{ ...ORDER, status: "submitted", filled: null, txHash: null }} fallbackLine="Bought Everyday Tech" />);
    expect(screen.getByText("Processing")).toBeTruthy();
    expect(screen.getByText("Set when the order fills")).toBeTruthy();
    expect(screen.queryByText("Filled")).toBeNull();
    expect(screen.queryByText("Buy again")).toBeNull();
    expect(screen.queryByText("View on Basescan")).toBeNull();
  });

  it("shows why an order failed", async () => {
    await renderWithData(<OrderDetail order={{ ...ORDER, status: "failed", failureReason: "Price moved too far", filled: null }} fallbackLine="Bought Everyday Tech" />);
    expect(screen.getByText("Failed")).toBeTruthy();
    expect(screen.getByText("Price moved too far")).toBeTruthy();
  });

  it("shows a withdrawal's address, amount and transaction", async () => {
    await renderWithData(<WithdrawalDetail withdrawal={{ id: "w1", to: "0x1111111111111111111111111111111111111111", amount: "10.00", status: "sent", failureReason: null, txHash: HASH, createdAt: ORDER.createdAt }} />);
    expect(screen.getAllByText("Sent")).toHaveLength(2);
    expect(screen.getByText("0x1111…1111")).toBeTruthy();
    expect(screen.getByText("10.00 USDC")).toBeTruthy();
    expect(screen.getByText("View on Basescan")).toBeTruthy();
  });
});
