import { screen, userEvent, waitFor } from "@testing-library/react-native";
import { ShareCardImage } from "@/features/trading/ShareCardImage";
import type { Basket } from "@/types/basket";
import { renderWithData, toast } from "./render";

jest.mock("react-native-view-shot", () => ({ captureRef: jest.fn(async () => "file:///tmp/card.png") }));
jest.mock("expo-sharing", () => ({ shareAsync: jest.fn(async () => undefined) }));
const { shareAsync } = jest.requireMock("expo-sharing");
const { captureRef } = jest.requireMock("react-native-view-shot");

const BASKET: Basket = { id: "chip-kings", name: "Chip Kings", description: "", curator: { name: "B", handle: "b" }, allocation: [], returnPct: 12, period: "1Y", spark: [], holders: 1, minAmount: 5 };

beforeEach(() => toast.mockClear());

describe("share card picture", () => {
  it("captures the card and opens the share sheet with the image", async () => {
    await renderWithData(<ShareCardImage basket={BASKET} handle="nia" />);
    await userEvent.press(screen.getByRole("button", { name: "Share as picture" }));
    await waitFor(() => expect(shareAsync).toHaveBeenCalledWith("file:///tmp/card.png", expect.objectContaining({ mimeType: "image/png" })));
    expect(captureRef).toHaveBeenCalledWith(expect.anything(), { format: "png", quality: 1, result: "tmpfile" });
  });

  it("says so when the share fails", async () => {
    captureRef.mockRejectedValueOnce(new Error("no view"));
    await renderWithData(<ShareCardImage basket={BASKET} handle="nia" />);
    await userEvent.press(screen.getByRole("button", { name: "Share as picture" }));
    await waitFor(() => expect(toast).toHaveBeenCalledWith(expect.objectContaining({ kind: "err" })));
  });
});
