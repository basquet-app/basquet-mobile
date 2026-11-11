import { render, screen, userEvent, waitFor } from "@testing-library/react-native";
import { api } from "@/api/client";
import { FollowButton } from "@/components/social/FollowButton";
import { Delta } from "@/components/ui/Delta";
import { LiveTrades } from "@/features/home/LiveTrades";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { renderWithData, toast } from "./render";
import { mockPush } from "./setup";

// Components read through the API client; each test answers its requests here.
jest.mock("@/api/client", () => ({ api: jest.fn(), newIdempotencyKey: () => "test-key-123" }));
const mockApi = api as jest.MockedFunction<typeof api>;

const ME = { id: "u1", name: "Nia Okafor", handle: "niabuilds", walletAddress: null, walletDelegated: false, cash: "100.00" };
const POST = {
  id: "p1",
  author: { name: "Leo Park", handle: "leowatches" },
  createdAt: new Date().toISOString(),
  action: "Bought",
  subject: { type: "basket", id: "chip-kings", name: "Chip Kings" },
  preview: { caption: "Basket · 2 stocks", returnPct: 12, period: "1Y", items: [{ label: "NVDA", weight: 60 }] },
  body: "Adding weekly.",
  reactions: [],
};

beforeEach(() => {
  toast.mockClear();
  mockApi.mockReset();
  mockApi.mockImplementation(async (path: string) => {
    if (path === "/me") return { user: ME };
    if (path === "/me/following") return { people: [] };
    if (path.startsWith("/feed")) return { posts: [POST], next: null };
    if (path === "/baskets") return { baskets: [] };
    return undefined;
  });
});

describe("Delta", () => {
  it("shows a signed percentage", async () => {
    await render(<Delta value={38.2} period="1Y" />);
    expect(screen.getByText(/\+38\.20%/)).toBeOnTheScreen();
  });
});

describe("Follow button", () => {
  it("follows someone, tells the server, and says so", async () => {
    await renderWithData(<FollowButton person={{ name: "Priya Nair", handle: "priyanair" }} />);
    await userEvent.press(await screen.findByRole("button", { name: "Follow" }));
    expect(mockApi).toHaveBeenCalledWith("/users/priyanair/follow", { method: "PUT" });
    await waitFor(() => expect(toast).toHaveBeenCalledWith({ kind: "ok", title: "Following Priya", description: "Their trades will show in your Feed." }));
    expect(screen.getByRole("button", { name: "Following" })).toBeOnTheScreen();

    await userEvent.press(screen.getByRole("button", { name: "Following" }));
    expect(mockApi).toHaveBeenCalledWith("/users/priyanair/follow", { method: "DELETE" });
  });
});

describe("Live trades", () => {
  it("lists other people's trades and Copy opens Buy for that basket", async () => {
    await renderWithData(<LiveTrades />);
    await userEvent.press(await screen.findByRole("button", { name: "Copy Chip Kings" }));
    expect(mockPush).toHaveBeenCalledWith({ pathname: "/buy/[id]", params: { id: "chip-kings" } });
  });
});

describe("By stock panel", () => {
  const items = [
    { label: "NVDA", weight: 24 },
    { label: "MSFT", weight: 14 },
    { label: "Other", weight: 62, color: "other" as const },
  ];

  it("shows the count, an 'N more' row, and focuses a stock you pick", async () => {
    await render(<ExposurePanel items={items} stockCount={13} />);
    expect(screen.getByText("13")).toBeOnTheScreen();
    expect(screen.getByText("11 more")).toBeOnTheScreen();

    const nvda = screen.getByRole("button", { name: "NVDA, 24%" });
    await userEvent.press(nvda);
    expect(nvda).toBeSelected();
    expect(screen.queryByText("stocks")).not.toBeOnTheScreen();

    await userEvent.press(nvda);
    expect(nvda).not.toBeSelected();
    expect(screen.getByText("stocks")).toBeOnTheScreen();
  });
});
