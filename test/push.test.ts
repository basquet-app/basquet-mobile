import { api } from "@/api/client";
import { pushHref } from "@/lib/push";
import { enablePush, registerIfAllowed, unregisterPush } from "@/services/devices";

jest.mock("@/api/client", () => ({ api: jest.fn() }));
const mockApi = api as jest.MockedFunction<typeof api>;

jest.mock("expo-notifications", () => ({
  setNotificationHandler: jest.fn(),
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
  getExpoPushTokenAsync: jest.fn(async () => ({ data: "ExponentPushToken[abc]" })),
  setNotificationChannelAsync: jest.fn(),
  AndroidImportance: { DEFAULT: 3 },
}));
jest.mock("expo-constants", () => ({ __esModule: true, default: { expoConfig: { extra: { eas: { projectId: "proj-1" } } } } }));
const mockNotifications = jest.requireMock("expo-notifications");
const mockConstants = jest.requireMock("expo-constants").default;

const response = (data: Record<string, unknown>) => ({ notification: { request: { content: { data } } } }) as never;

beforeEach(() => {
  mockApi.mockReset();
  jest.spyOn(console, "info").mockImplementation(() => undefined);
});

describe("push", () => {
  it("opens only in-app links from a tapped push", () => {
    expect(pushHref(response({ href: "/basket/chip-kings" }))).toBe("/basket/chip-kings");
    expect(pushHref(response({ href: "https://evil.example" }))).toBeNull();
    expect(pushHref(null)).toBeNull();
  });

  it("asks only when never asked, registers the token, and removes it on sign-out", async () => {
    mockNotifications.getPermissionsAsync.mockResolvedValue({ status: "undetermined" });
    mockNotifications.requestPermissionsAsync.mockResolvedValue({ status: "granted" });
    await expect(enablePush()).resolves.toBe("granted");
    expect(mockApi).toHaveBeenCalledWith("/me/devices", { method: "POST", body: { token: "ExponentPushToken[abc]", platform: "ios" } });
    await unregisterPush();
    expect(mockApi).toHaveBeenCalledWith("/me/devices", { method: "DELETE", body: { token: "ExponentPushToken[abc]" } });
  });

  it("never prompts on its own, and skips registration without an EAS project", async () => {
    mockNotifications.getPermissionsAsync.mockResolvedValue({ status: "undetermined" });
    mockNotifications.requestPermissionsAsync.mockClear();
    await registerIfAllowed();
    expect(mockNotifications.requestPermissionsAsync).not.toHaveBeenCalled();
    mockNotifications.getPermissionsAsync.mockResolvedValue({ status: "granted" });
    mockConstants.expoConfig = {};
    await registerIfAllowed();
    expect(mockApi).not.toHaveBeenCalled();
  });
});
