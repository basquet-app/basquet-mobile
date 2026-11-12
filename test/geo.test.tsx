import { screen, userEvent } from "@testing-library/react-native";
import { ApiError } from "@/api/client";
import { queryClient } from "@/api/query-client";
import { Unavailable } from "@/features/geo/Unavailable";
import { GEO_KEY, blockedLocation } from "@/services/geo";
import { renderWithData } from "./render";

afterAll(() => queryClient.clear());

describe("location gate", () => {
  it("turns the backend's 451 answers into a blocked location, and ignores other errors", () => {
    expect(blockedLocation(new ApiError(451, "region_blocked", "no"))).toEqual({ country: null, allowed: false, reason: "blocked" });
    expect(blockedLocation(new ApiError(451, "location_unknown", "no"))?.reason).toBe("unknown");
    expect(blockedLocation(new ApiError(403, "not_eligible", "no"))).toBeNull();
    expect(blockedLocation(new Error("offline"))).toBeNull();
  });

  it("switches the whole app over when any request is refused for location", () => {
    const onError = queryClient.getQueryCache().config.onError as (error: unknown) => void;
    onError(new ApiError(451, "region_blocked", "no"));
    expect(queryClient.getQueryData(GEO_KEY)).toMatchObject({ allowed: false, reason: "blocked" });
  });

  it("says why, and lets you try again", async () => {
    const onRetry = jest.fn();
    await renderWithData(<Unavailable location={{ country: "US", allowed: false, reason: "blocked" }} onRetry={onRetry} />);
    expect(screen.getByText("Basquet isn’t available in your country")).toBeTruthy();
    await userEvent.setup().press(screen.getByText("Try again"));
    expect(onRetry).toHaveBeenCalled();
  });

  it("asks you to turn off a VPN when it can't tell where you are", async () => {
    await renderWithData(<Unavailable location={{ country: null, allowed: false, reason: "unknown" }} onRetry={jest.fn()} />);
    expect(screen.getByText("We couldn’t confirm where you are")).toBeTruthy();
  });
});
