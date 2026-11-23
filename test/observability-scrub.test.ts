import * as Sentry from "@sentry/react-native";

const CODE = "ABCDEFGHJKMNPQRSTUVWXYZ234";

// Loads a module fresh with keys set, so the real PostHog and Sentry setup runs against mocks.
function loadWithKeys<T>(path: string, PostHog?: jest.Mock): T {
  let loaded: T;
  jest.isolateModules(() => {
    jest.doMock("@/constants/env", () => ({ APP_ENV: "test", POSTHOG_KEY: "phc_test", POSTHOG_HOST: "https://x", SENTRY_DSN: "https://k@sentry.example/1" }));
    if (PostHog) jest.doMock("posthog-react-native", () => PostHog);
    loaded = require(path);
  });
  return loaded!;
}

describe("gift codes never leave for PostHog or Sentry", () => {
  const screenSpy = jest.fn();
  const PostHog = jest.fn(() => ({ register: jest.fn(), screen: screenSpy, capture: jest.fn() }));
  const analytics = loadWithKeys<typeof import("@/lib/observability/analytics")>("@/lib/observability/analytics", PostHog);

  it("scrubs screen names and passes a before_send that scrubs every event", () => {
    analytics.screen(`/claim/${CODE}`);
    expect(screenSpy).toHaveBeenCalledWith("/claim/:code");
    const options = (PostHog.mock.calls[0] as unknown[])[1] as { before_send: typeof analytics.scrubCapture };
    const opened = options.before_send({ event: "Application Opened", properties: { url: `basquet://gift/${CODE}` } });
    expect(opened?.properties).toEqual({ url: "basquet://gift/:code" });
    expect(analytics.scrubCapture({ event: "$screen", properties: { $screen_name: `/gifts/${CODE}` } })?.properties?.$screen_name).toBe("/gifts/:code");
  });

  it("starts Sentry with hooks that scrub errors, breadcrumbs and spans", () => {
    const { initSentry, SCRUB_HOOKS } = loadWithKeys<typeof import("@/lib/observability/sentry")>("@/lib/observability/sentry");
    initSentry();
    expect(Sentry.init).toHaveBeenCalledWith(expect.objectContaining(SCRUB_HOOKS));
    const error = SCRUB_HOOKS.beforeSend({ type: undefined, transaction: `/claim/${CODE}`, request: { url: `https://api.basquet.trade/gifts/${CODE}` }, message: `bad ${CODE}` });
    expect(JSON.stringify(error)).not.toContain(CODE);
    expect(SCRUB_HOOKS.beforeBreadcrumb({ category: "xhr", data: { url: `/gifts/${CODE}/claim` }, message: `/claim/${CODE}` })).toEqual({ category: "xhr", data: { url: "/gifts/:code/claim" }, message: "/claim/:code" });
    const tx = SCRUB_HOOKS.beforeSendTransaction({ type: "transaction", transaction: "/claim/[code]", spans: [{ description: `POST /gifts/${CODE}/claim`, span_id: "s", trace_id: "t", start_timestamp: 0, data: {} }] });
    expect(JSON.stringify(tx)).not.toContain(CODE);
  });
});
