import { render, screen, userEvent } from "@testing-library/react-native";
import { StartCard } from "@/features/home/StartCard";
import type { Basket } from "@/types/basket";
import { mockPush } from "./setup";

const BASKET: Basket = {
  id: "chip-kings",
  name: "Chip Kings",
  description: "",
  curator: { name: "Basquet", handle: "basquet" },
  allocation: [
    { label: "NVDA", weight: 60 },
    { label: "MU", weight: 40 },
  ],
  returnPct: 12,
  period: "1Y",
  spark: [],
  holders: 10,
  minAmount: 5,
};

describe("Start with $5", () => {
  it("opens Buy for the basket with $5 filled in", async () => {
    await render(<StartCard basket={BASKET} />);
    expect(screen.getByText("Start with $5")).toBeOnTheScreen();
    await userEvent.press(screen.getByRole("button", { name: "Buy $5 of Chip Kings" }));
    expect(mockPush).toHaveBeenCalledWith({ pathname: "/buy/[id]", params: { id: "chip-kings", amount: "5" } });
  });
});
