import { Text } from "react-native";
import { render, screen } from "@testing-library/react-native";
import { api, ApiError, setTokenGetter } from "@/api/client";
import { guestGated } from "@/features/auth/guest";
import { mockPush, mockRedirect } from "./setup";

const mockUser = { current: null as null | { id: string } };
jest.mock("@privy-io/expo", () => ({ usePrivy: () => ({ user: mockUser.current }) }));

const Buy = guestGated(() => <Text>Buy screen</Text>);

describe("guests", () => {
  it("never send a write: it goes to sign-in instead of the backend", async () => {
    setTokenGetter(async () => null);
    const fetchSpy = jest.spyOn(globalThis, "fetch");
    await expect(api("/follows/nia", { method: "POST" })).rejects.toMatchObject({ code: "sign_in_required" });
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith("/sign-in");
    expect(new ApiError(401, "sign_in_required", "x")).toBeInstanceOf(Error);
    fetchSpy.mockRestore();
  });

  it("are sent from action screens to sign-in, and signed-in people see them", async () => {
    mockUser.current = null;
    await render(<Buy />);
    expect(mockRedirect).toHaveBeenCalledWith("/sign-in");
    expect(screen.queryByText("Buy screen")).toBeNull();

    mockUser.current = { id: "privy-1" };
    await render(<Buy />);
    expect(screen.getByText("Buy screen")).toBeTruthy();
  });
});
