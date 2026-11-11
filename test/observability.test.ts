import * as Sentry from "@sentry/react-native";
import { ApiError } from "@/api/client";
import { queryClient } from "@/api/query-client";
import { track } from "@/lib/observability/analytics";
import { setObservedUser } from "@/lib/observability/identity";

const failWith = (error: unknown) => queryClient.fetchQuery({ queryKey: ["boom", Math.random()], queryFn: () => Promise.reject(error), retry: false }).catch(() => undefined);

describe("observability", () => {
  beforeEach(() => jest.clearAllMocks());
  // The shared client keeps failed queries cached on a timer; clearing it lets Jest exit.
  afterAll(() => queryClient.clear());

  it("reports server errors and crashes to Sentry", async () => {
    await failWith(new ApiError(500, "internal", "Down"));
    await failWith(new Error("crash"));
    expect(Sentry.captureException).toHaveBeenCalledTimes(2);
  });

  it("doesn't report expected 4xx answers", async () => {
    await failWith(new ApiError(404, "not_found", "Missing"));
    await failWith(new ApiError(403, "not_eligible", "Not here"));
    expect(Sentry.captureException).not.toHaveBeenCalled();
  });

  it("tags Sentry with the Privy ID only and clears it on sign-out", () => {
    setObservedUser("privy-1");
    expect(Sentry.setUser).toHaveBeenCalledWith({ id: "privy-1" });
    setObservedUser(undefined);
    expect(Sentry.setUser).toHaveBeenLastCalledWith(null);
  });

  it("tracking is a no-op without a PostHog key", () => {
    expect(() => track("order_filled", { kind: "buy" })).not.toThrow();
  });
});
