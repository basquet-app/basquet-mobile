import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, fireEvent, render, renderHook, screen } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { AmountInput } from "@/components/forms/AmountInput";
import { BalanceLine } from "@/components/wallet/BalanceLine";
import { useOrder } from "@/features/trading/useOrder";
import { buyShortfall, maxBuyAmount } from "@/lib/amount";

jest.mock("@/api/client", () => ({ api: jest.fn(), newIdempotencyKey: () => "key-1" }));

const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } })}>{children}</QueryClientProvider>;
const buyLine = (cash: number, amount: number, min = 5) => render(<BalanceLine balance={cash} amount={amount} shortfall={buyShortfall(amount, min, cash)} />);

describe("Max and Available to spend agree on the buy screen", () => {
  it("shows a fractional-cent balance rounded down, the figure Max fills, and how much to add", async () => {
    const onChange = jest.fn();
    await render(<AmountInput value="5" onChange={onChange} max={maxBuyAmount(3.189388)} />);
    fireEvent.press(screen.getByText("Max"));
    expect(onChange).toHaveBeenCalledWith("3.18");
  });

  it("shows that same rounded-down figure above the swipe, and how much to add for the $5 minimum", async () => {
    await buyLine(3.189388, 3.18);
    expect(screen.getByText("Available to spend")).toBeTruthy();
    expect(screen.getByText("$3.18")).toBeTruthy();
    expect(screen.getByText("Add $1.82")).toBeTruthy();
  });

  it("uses an exact-cent balance as is, with what's left after the buy", async () => {
    await buyLine(12.34, 12.34);
    expect(screen.getByText("$12.34")).toBeTruthy();
    expect(screen.getByText("$0.00")).toBeTruthy();
    expect(screen.queryByText(/^Add /)).toBeNull();
  });

  it("has Max off at zero", async () => {
    const onChange = jest.fn();
    await render(<AmountInput value="" onChange={onChange} max={maxBuyAmount(0)} />);
    fireEvent.press(screen.getByText("Max"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("asks for the whole minimum at zero", async () => {
    await buyLine(0, 0);
    expect(screen.getByText("Add $5.00")).toBeTruthy();
  });

  it("asks for the rest of the minimum when the balance is below it", async () => {
    await buyLine(2.5, 2.5);
    expect(screen.getByText("Add $2.50")).toBeTruthy();
  });

  it("caps at the per-order limit and shows the total cash apart", async () => {
    await buyLine(12_345.678, 10_000);
    expect(screen.getByText("$10,000.00")).toBeTruthy();
    expect(screen.getByText("$12,345.68 in your balance. Up to $10,000.00 per order.")).toBeTruthy();
  });

  it("keeps the gift screen on the plain cash balance", async () => {
    await render(<BalanceLine balance={3.189388} amount={25} />);
    expect(screen.getByText("Basquet balance")).toBeTruthy();
    expect(screen.getByText("$3.19")).toBeTruthy();
  });

  it("keeps a Max amount when switching how often, and refuses more than the limit", async () => {
    const { result } = await renderHook(() => useOrder({ basketId: "ai-software", side: "Buy", balance: 20_000, minAmount: 5 }), { wrapper });
    await act(async () => result.current.setAmount("10000.00"));
    await act(async () => result.current.setFrequency("Weekly"));
    expect(result.current.amount).toBe("10000.00");
    expect(result.current.invalid).toBe(false);
    await act(async () => result.current.setAmount("10001"));
    expect(result.current.invalid).toBe(true);
  });
});
