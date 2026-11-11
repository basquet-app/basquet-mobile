import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, render, renderHook, screen, userEvent } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { api } from "@/api/client";
import { BasketStockRow } from "@/features/baskets/BasketStockRow";
import { useOrder } from "@/features/trading/useOrder";

jest.mock("@/api/client", () => ({ api: jest.fn(), newIdempotencyKey: () => "key-1" }));
const mockApi = api as jest.MockedFunction<typeof api>;

const NVDA = { ticker: "NVDA", name: "NVIDIA", price: 182.4, change: 2.3, color: 1 as const };
const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } })}>{children}</QueryClientProvider>;

describe("sell one stock", () => {
  it("shows Sell on a stock row only when you can sell", async () => {
    const onSell = jest.fn();
    await render(<BasketStockRow stock={NVDA} weight={40} onSell={onSell} />);
    await userEvent.press(screen.getByRole("button", { name: "Sell NVDA" }));
    expect(onSell).toHaveBeenCalled();
    await render(<BasketStockRow stock={NVDA} weight={40} />);
    expect(screen.queryByRole("button", { name: "Sell NVDA" })).toBeNull();
  });

  it("places a sell_stock order for that ticker, and 'all' when you sell everything", async () => {
    mockApi.mockResolvedValue({ order: { id: "o1", status: "filled" } });
    const { result } = await renderHook(() => useOrder({ basketId: "chip-kings", side: "Sell", balance: 40, minAmount: 1, initialAmount: "40", ticker: "NVDA" }), { wrapper });
    await act(() => result.current.submit());
    expect(mockApi).toHaveBeenCalledWith("/orders", { method: "POST", body: { kind: "sell_stock", basketId: "chip-kings", ticker: "NVDA", amount: "all" }, idempotencyKey: "key-1" });
    expect(result.current.step).toBe("done");
  });
});
