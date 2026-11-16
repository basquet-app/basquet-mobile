import { screen, userEvent, waitFor } from "@testing-library/react-native";
import { api } from "@/api/client";
import { XAccountRow } from "@/features/settings/XAccountRow";
import { renderWithData, toast } from "./render";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

const mockLink = jest.fn(async () => ({}));
jest.mock("@privy-io/expo", () => ({
  usePrivy: () => ({ user: { id: "privy-1", linked_accounts: [] } }),
  useLinkWithOAuth: () => ({ link: mockLink, state: { status: "initial" } }),
  useUnlinkOAuth: () => ({ unlinkOAuth: mockUnlink }),
}));
const mockUnlink = jest.fn(async () => ({}));

beforeEach(() => {
  toast.mockClear();
  mockApi.mockReset();
});

describe("Connect X", () => {
  it("disconnects X and clears the handle", async () => {
    mockApi.mockImplementation(async (path: string) => (path === "/me" ? { user: { handle: "nia", xHandle: "nia_x" } } : { user: { handle: "nia", xHandle: null } }));
    await renderWithData(<XAccountRow />);
    await userEvent.press(await screen.findByRole("button", { name: "Disconnect" }));
    expect(mockApi).toHaveBeenCalledWith("/me/x", { method: "DELETE" });
    await waitFor(() => expect(toast).toHaveBeenCalledWith({ kind: "ok", title: "X disconnected" }));
  });

  it("links X through Privy, syncs it, then shows the handle", async () => {
    mockApi.mockImplementation(async (path: string) => (path === "/me" ? { user: { handle: "nia", xHandle: null } } : { user: { handle: "nia", xHandle: "nia_x" } }));
    await renderWithData(<XAccountRow />);
    await userEvent.press(await screen.findByRole("button", { name: "Connect" }));
    expect(mockLink).toHaveBeenCalledWith({ provider: "twitter" });
    expect(mockApi).toHaveBeenCalledWith("/me/x/sync", { method: "POST" });
    await waitFor(() => expect(toast).toHaveBeenCalledWith({ kind: "ok", title: "Connected @nia_x" }));
    expect(screen.getByText("@nia_x")).toBeOnTheScreen();
  });

  it("explains when the backend can't find a linked account", async () => {
    mockApi.mockImplementation(async (path: string) => {
      if (path === "/me") return { user: { handle: "nia", xHandle: null } };
      throw { status: 409, code: "x_not_linked", message: "No X account" };
    });
    await renderWithData(<XAccountRow />);
    await userEvent.press(await screen.findByRole("button", { name: "Connect" }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith({ kind: "err", title: "Couldn’t connect X", description: "X didn’t finish linking. Try again." }));
  });
});
