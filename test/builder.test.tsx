import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { api } from "@/api/client";
import { setWeight, toWeights } from "@/features/builder/draft";
import { stockPool, useCopyBasket, useCreateBasket } from "@/services/builder";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const BASKET = { id: "mine", name: "Mine", description: "", curator: { name: "Nia", handle: "nia" }, allocation: [], returnPct: 0, period: "1Y", tags: [], spark: [], holders: 0, minAmount: "5.00" };
const STOCKS = { NVDA: { ticker: "NVDA", name: "NVIDIA", price: 1, change: 0, color: 1 as const }, MU: { ticker: "MU", name: "Micron", price: 1, change: 0, color: 1 as const } };

const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } })}>{children}</QueryClientProvider>;

beforeEach(() => mockApi.mockReset());

describe("draft weights", () => {
  it("rounds to whole percents that add up to 100", () => {
    const thirds = toWeights([{ label: "A", weight: 10 }, { label: "B", weight: 10 }, { label: "C", weight: 10 }]);
    expect(thirds.map((w) => w.weight)).toEqual([34, 33, 33]);
    const odd = toWeights([{ label: "A", weight: 35 }, { label: "B", weight: 25 }, { label: "C", weight: 20 }, { label: "D", weight: 20 }, { label: "E", weight: 10 }]);
    expect(odd.reduce((s, w) => s + w.weight, 0)).toBe(100);
  });

  it("sets any whole weight exactly and the others share the rest", () => {
    const three = [{ label: "A", weight: 50 }, { label: "B", weight: 30 }, { label: "C", weight: 20 }];
    const a37 = setWeight(three, "A", 37);
    expect(a37.map((i) => i.weight)).toEqual([37, 38, 25]);
    expect(setWeight(three, "B", 31).map((i) => i.weight)).toEqual([49, 31, 20]);
    // Never more than leaves 1% for each other stock, never under 1%.
    expect(setWeight(three, "A", 100).map((i) => i.weight)).toEqual([98, 1, 1]);
    expect(setWeight(three, "A", 0)[0].weight).toBe(1);
  });

  it("seeds from the live stocks, picked ones first", () => {
    expect(stockPool(STOCKS, ["MU"]).map((s) => s.ticker)).toEqual(["MU", "NVDA"]);
  });
});

describe("saving baskets", () => {
  it("creates a basket with its weights and leaves out an empty idea", async () => {
    mockApi.mockResolvedValue({ basket: BASKET });
    const { result } = await renderHook(() => useCreateBasket(), { wrapper });
    const basket = await result.current({ name: "Mine", description: "", weights: [{ ticker: "NVDA", weight: 100 }] });
    expect(mockApi).toHaveBeenCalledWith("/baskets", { method: "POST", body: { name: "Mine", description: undefined, weights: [{ ticker: "NVDA", weight: 100 }] } });
    expect(basket.minAmount).toBe(5);
  });

  it("copies a basket", async () => {
    mockApi.mockResolvedValue({ basket: BASKET });
    const { result } = await renderHook(() => useCopyBasket(), { wrapper });
    await expect(result.current("chip-kings")).resolves.toMatchObject({ id: "mine" });
    expect(mockApi).toHaveBeenCalledWith("/baskets/chip-kings/copy", { method: "POST", body: {} });
  });
});
