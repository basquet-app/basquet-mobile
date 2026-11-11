import { screen, userEvent } from "@testing-library/react-native";
import { ApiError } from "@/api/client";
import DeleteAccountScreen from "@/app/delete-account";
import { useDeleteAccount } from "@/services/account";
import { renderWithData } from "./render";

const mockRemove = jest.fn();
const mockSignOut = jest.fn();
jest.mock("@/services/account", () => ({ useDeleteAccount: jest.fn() }));
jest.mock("@/features/auth/useSignOut", () => ({ useSignOut: () => mockSignOut }));
(useDeleteAccount as jest.Mock).mockReturnValue(mockRemove);

beforeEach(() => {
  mockRemove.mockReset();
  mockSignOut.mockReset();
});

async function typeAndConfirm(word: string) {
  const user = userEvent.setup();
  await renderWithData(<DeleteAccountScreen />);
  await user.type(screen.getByLabelText("Type DELETE to confirm"), word);
  await user.press(screen.getByText("Delete my account"));
}

describe("delete account", () => {
  it("does nothing until DELETE is typed", async () => {
    await typeAndConfirm("DELE");
    expect(mockRemove).not.toHaveBeenCalled();
  });

  it("deletes, then signs out", async () => {
    mockRemove.mockResolvedValue(undefined);
    await typeAndConfirm("DELETE");
    expect(mockRemove).toHaveBeenCalledTimes(1);
    expect(mockSignOut).toHaveBeenCalledTimes(1);
  });

  it("says what's left when the account still holds something", async () => {
    mockRemove.mockRejectedValue(new ApiError(409, "account_not_empty", "Not empty", ["holdings", "pending_orders"]));
    await typeAndConfirm("DELETE");
    expect(await screen.findByText("Sell your baskets first.")).toBeOnTheScreen();
    expect(screen.getByText("Wait for your open order to finish.")).toBeOnTheScreen();
    expect(mockSignOut).not.toHaveBeenCalled();
  });

  it("explains when deletion isn't live yet", async () => {
    mockRemove.mockRejectedValue(new ApiError(404, "not_found", "Not found"));
    await typeAndConfirm("DELETE");
    expect(await screen.findByText(/isn’t available yet/)).toBeOnTheScreen();
  });
});
