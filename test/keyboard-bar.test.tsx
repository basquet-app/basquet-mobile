import { fireEvent, render, screen } from "@testing-library/react-native";
import { Keyboard } from "react-native";
import { TextField } from "@/components/forms/TextField";

describe("keyboard bar", () => {
  it("shows Close and Done above the keyboard; Done runs the field's action, Close only hides the keyboard", async () => {
    const dismiss = jest.spyOn(Keyboard, "dismiss");
    const submit = jest.fn();
    await render(<TextField placeholder="you@email.com" value="a@b.co" onChangeText={() => undefined} onSubmitEditing={submit} />);
    fireEvent.press(screen.getByText("Close"));
    expect(submit).not.toHaveBeenCalled();
    fireEvent.press(screen.getByText("Done"));
    expect(submit).toHaveBeenCalledTimes(1);
    expect(dismiss).toHaveBeenCalledTimes(2);
  });
});
