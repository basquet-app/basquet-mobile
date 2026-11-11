import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, renderHook, screen, userEvent } from "@testing-library/react-native";
import type { ReactNode } from "react";
import { api } from "@/api/client";
import { CountryPicker } from "@/features/eligibility/CountryPicker";
import { canTrade, useConfirmEligibility } from "@/services/eligibility";
import { meQuery } from "@/services/session";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
const wrapper = ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;

beforeEach(() => mockApi.mockReset());

describe("eligibility", () => {
  it("lets only non-US persons outside the US trade", () => {
    expect(canTrade("GB", true)).toBe(true);
    expect(canTrade("GB", false)).toBe(false);
    expect(canTrade("US", true)).toBe(false);
    expect(canTrade(undefined, true)).toBe(false);
  });

  it("saves the country and stores the updated account", async () => {
    mockApi.mockResolvedValue({ user: { handle: "nia", eligible: true } });
    const confirm = (await renderHook(() => useConfirmEligibility(), { wrapper })).result.current;
    await expect(confirm("IN")).resolves.toBe(true);
    expect(mockApi).toHaveBeenCalledWith("/me/eligibility", { method: "POST", body: { country: "IN", notUsPerson: true } });
    expect(client.getQueryData(meQuery.queryKey)).toMatchObject({ eligible: true });
  });

  it("lets you through while the endpoint isn't live, and passes on a refusal", async () => {
    const confirm = (await renderHook(() => useConfirmEligibility(), { wrapper })).result.current;
    mockApi.mockRejectedValueOnce({ status: 404 });
    await expect(confirm("IN")).resolves.toBe(true);
    mockApi.mockRejectedValueOnce({ status: 403, code: "not_eligible" });
    await expect(confirm("US")).rejects.toMatchObject({ code: "not_eligible" });
  });

  it("finds a country as you type and picks it", async () => {
    const onChange = jest.fn();
    await render(<CountryPicker onChange={onChange} />);
    await userEvent.type(screen.getByDisplayValue(""), "ind");
    expect(screen.getByText("India")).toBeOnTheScreen();
    expect(screen.getByText("Indonesia")).toBeOnTheScreen();
    await userEvent.press(screen.getByText("India"));
    expect(onChange).toHaveBeenCalledWith("IN");
  });
});
