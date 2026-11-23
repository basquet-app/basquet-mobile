import { act, render, screen, userEvent } from "@testing-library/react-native";
import SignInScreen from "@/app/sign-in";
import { signInErrorMessage } from "@/features/auth/sign-in-error";

const mockSendCode = jest.fn();
const mockLoginWithCode = jest.fn();
jest.mock("@/lib/privy", () => ({
  GUEST_MODE_ONLY: false,
  useLoginWithEmail: () => ({ sendCode: mockSendCode, loginWithCode: mockLoginWithCode, state: { status: "initial" } }),
}));

const privyError = (message: string) => Object.assign(new Error(message), { name: "PrivyApiError" });

describe("sign-in errors", () => {
  it("turn Privy's developer messages into plain words", () => {
    expect(signInErrorMessage(privyError("[Input error] `email`: Invalid email address"))).toBe("That doesn’t look like an email address.");
    expect(signInErrorMessage(privyError("Invalid email and code combination"))).toBe("That code isn’t right. Check the latest email and try again.");
    expect(signInErrorMessage(privyError("Too many requests"))).toBe("Too many tries. Wait a minute and try again.");
    expect(signInErrorMessage(privyError("Something odd"))).toBe("Couldn’t sign you in. Try again.");
  });

  it("show a rejected email in plain words and stay on the email step", async () => {
    mockSendCode.mockRejectedValueOnce(privyError("[Input error] `email`: Invalid email address"));
    const user = userEvent.setup();
    await render(<SignInScreen />);
    await user.type(screen.getByLabelText("you@email.com"), "alex@example.");
    await user.press(screen.getByText("Continue"));
    expect(await screen.findByText("That doesn’t look like an email address.")).toBeTruthy();
    expect(screen.queryByText(/Input error/)).toBeNull();
    expect(screen.queryByText("Check your email")).toBeNull();
  });

  it("clear a wrong-code error when going back to change the email", async () => {
    mockSendCode.mockResolvedValueOnce(undefined);
    mockLoginWithCode.mockRejectedValueOnce(privyError("Invalid email and code combination"));
    const user = userEvent.setup();
    await render(<SignInScreen />);
    await user.type(screen.getByLabelText("you@email.com"), "alex@example.com");
    await user.press(screen.getByText("Continue"));
    await user.type(await screen.findByLabelText("6-digit code"), "000000");
    await user.press(screen.getByText("Sign in"));
    expect(await screen.findByText("That code isn’t right. Check the latest email and try again.")).toBeTruthy();

    await user.press(screen.getByText("Use a different email"));
    expect(await screen.findByText("Sign in to Basquet")).toBeTruthy();
    expect(screen.queryByText(/code isn’t right/)).toBeNull();
  });

  it("lock Resend code for 30 seconds, then send the code again", async () => {
    jest.useFakeTimers();
    mockSendCode.mockReset().mockResolvedValue(undefined);
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    await render(<SignInScreen />);
    await user.type(screen.getByLabelText("you@email.com"), "alex@example.com");
    await user.press(screen.getByText("Continue"));
    expect(await screen.findByText("Resend code in 0:30")).toBeTruthy();

    for (let i = 0; i < 30; i++) await act(() => jest.advanceTimersByTime(1000));
    await user.press(await screen.findByText("Resend code"));
    expect(mockSendCode).toHaveBeenCalledTimes(2);
    expect(await screen.findByText("Resend code in 0:30")).toBeTruthy();
    jest.useRealTimers();
  });
});
