import { screen } from "@testing-library/react-native";
import { api } from "@/api/client";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { holdingsQuery } from "@/services/holders";
import { renderWithData } from "./render";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const LEO = { name: "Leo Park", handle: "leowatches" };
const PRIYA = { name: "Priya Nair", handle: "priyanair" };

beforeEach(() => mockApi.mockReset());

describe("friends who hold a basket", () => {
  it("asks for people you follow and names the first", async () => {
    mockApi.mockResolvedValue({ count: 2, people: [LEO, PRIYA] });
    await renderWithData(<FriendsHolding basketId="chip-kings" />);
    expect(await screen.findByText("Leo and 1 friend hold this")).toBeOnTheScreen();
    expect(mockApi).toHaveBeenCalledWith("/baskets/chip-kings/holders?scope=following");
  });

  it("shows nothing while the endpoint isn't live", async () => {
    mockApi.mockRejectedValue({ status: 404 });
    await renderWithData(<FriendsHolding basketId="chip-kings" />);
    expect(screen.queryByText(/hold/)).not.toBeOnTheScreen();
  });
});

describe("holdings", () => {
  it("maps someone's baskets and is empty on 404", async () => {
    mockApi.mockResolvedValueOnce({ baskets: [{ id: "x", name: "X", description: "", curator: null, allocation: [], returnPct: 1, period: "1Y", tags: [], spark: [], holders: 3, minAmount: "5.00" }] });
    await expect(holdingsQuery("leowatches").queryFn()).resolves.toEqual([expect.objectContaining({ id: "x", minAmount: 5 })]);
    mockApi.mockRejectedValueOnce({ status: 404 });
    await expect(holdingsQuery("leowatches").queryFn()).resolves.toEqual([]);
  });
});
