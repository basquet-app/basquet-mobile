import { screen } from "@testing-library/react-native";
import { TradingScope } from "@/features/trading/TradingScope";
import { renderWithData } from "./render";

describe("Allow trading screen", () => {
  it("lists what Basquet's key can and can never do, before anyone approves", async () => {
    await renderWithData(<TradingScope />);
    expect(screen.getByText("Basquet can")).toBeTruthy();
    expect(screen.getByText("Basquet can never")).toBeTruthy();
    expect(screen.getByText("Move your ETH")).toBeTruthy();
    expect(screen.getByText(/up to \$10,000 at a time/)).toBeTruthy();
  });
});
