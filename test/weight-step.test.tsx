import { screen, userEvent } from "@testing-library/react-native";
import { WeightStep } from "@/features/builder/WeightStep";
import { renderWithData } from "./render";

const ITEMS = [
  { label: "AAPL", weight: 50 },
  { label: "AMD", weight: 50 },
];

describe("weight pill", () => {
  it("shows the weight as one label, and tapping it lets you type a new one", async () => {
    const onSet = jest.fn();
    await renderWithData(<WeightStep items={ITEMS} onSet={onSet} />);
    await userEvent.press(screen.getByLabelText("AAPL weight, 50%. Tap to type a weight."));
    await userEvent.type(await screen.findByLabelText("AAPL weight"), "70", { submitEditing: true });
    expect(onSet).toHaveBeenCalledWith("AAPL", 70);
  });

  it("moves a weight by 1% with the buttons", async () => {
    const onSet = jest.fn();
    await renderWithData(<WeightStep items={ITEMS} onSet={onSet} />);
    await userEvent.press(screen.getByLabelText("More AMD"));
    expect(onSet).toHaveBeenCalledWith("AMD", 51);
  });
});
