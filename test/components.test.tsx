import { render, screen, userEvent } from "@testing-library/react-native";
import { FollowButton } from "@/components/social/FollowButton";
import { ToastContext } from "@/components/toasts/toast-context";
import { Delta } from "@/components/ui/Delta";
import { LiveTrades } from "@/features/home/LiveTrades";
import { ExposurePanel } from "@/features/portfolio/ExposurePanel";
import { listLiveTrades } from "@/services/social";
import { mockPush } from "./setup";

const toast = jest.fn();
const withToast = (ui: React.ReactElement) => render(<ToastContext.Provider value={toast}>{ui}</ToastContext.Provider>);

beforeEach(() => toast.mockClear());

describe("Delta", () => {
  it("shows a signed percentage", async () => {
    await render(<Delta value={38.2} period="1Y" />);
    expect(screen.getByText(/\+38\.20%/)).toBeOnTheScreen();
  });
});

describe("Follow button", () => {
  it("follows someone new and says so", async () => {
    await withToast(<FollowButton person={{ name: "Priya Nair", handle: "priyanair" }} />);
    await userEvent.press(screen.getByRole("button", { name: "Follow" }));
    expect(screen.getByRole("button", { name: "Following" })).toBeOnTheScreen();
    expect(toast).toHaveBeenCalledWith({ kind: "ok", title: "Following Priya", description: "Their trades will show in your Feed." });
    await userEvent.press(screen.getByRole("button", { name: "Following" }));
    expect(toast).toHaveBeenLastCalledWith({ kind: "ok", title: "Unfollowed Priya", description: undefined });
  });
});

describe("Live trades", () => {
  it("lists trades and Copy opens Buy for that basket", async () => {
    await render(<LiveTrades />);
    const first = listLiveTrades()[0]!;
    expect(screen.getByText("Live")).toBeOnTheScreen();
    await userEvent.press(screen.getByRole("button", { name: `Copy ${first.subject.name}` }));
    expect(mockPush).toHaveBeenCalledWith({ pathname: "/buy/[id]", params: { id: first.subject.id } });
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
