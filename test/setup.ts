// Animations run on native worklets; the libraries ship JS mocks for tests.
jest.mock("react-native-worklets", () => require("react-native-worklets/src/mock"));
// Reanimated's own mock still boots the native module, so a tiny stand-in: plain Views and values that don't animate.
jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  const id = (v: unknown) => v;
  // Builder-style animations (ZoomIn.duration(180).springify()...) return themselves at every step.
  const enter: Record<string, unknown> = new Proxy({}, { get: () => () => enter });
  return {
    __esModule: true,
    default: { View, createAnimatedComponent: id },
    View,
    createAnimatedComponent: id,
    useSharedValue: (v: unknown) => ({ value: v, get: () => v, set: () => undefined }),
    useAnimatedStyle: () => ({}),
    useAnimatedProps: () => ({}),
    withDelay: (_: number, v: unknown) => v,
    withTiming: id,
    withSpring: id,
    withRepeat: id,
    cancelAnimation: () => undefined,
    useReducedMotion: () => false,
    withSequence: (...v: unknown[]) => v[v.length - 1],
    Easing: { out: id, in: id, inOut: id, ease: id, cubic: id },
    ReduceMotion: { System: "system", Always: "always", Never: "never" },
    SlideInUp: enter,
    SlideOutUp: enter,
    FadeIn: enter,
    FadeOut: enter,
    ZoomIn: enter,
    FadeInDown: enter,
    LinearTransition: enter,
    interpolate: (v: number) => v,
  };
});

// Privy needs its native modules; tests only need a signed-in user and a token getter.
jest.mock("@privy-io/expo", () => ({
  usePrivy: () => ({ user: { id: "privy-1", linked_accounts: [] }, isReady: true, getAccessToken: async () => "test-token", logout: jest.fn() }),
  useEmbeddedEthereumWallet: () => ({ wallets: [], create: async () => undefined }),
  usePrivyClient: () => ({ embeddedWallet: { signWithUserSigner: async () => ({ signature: "test-signature" }) } }),
}));
export const mockFundWallet = jest.fn(async (_config: unknown) => {});
jest.mock("@privy-io/expo/ui", () => ({ useFundWallet: () => ({ fundWallet: mockFundWallet }), PrivyElements: () => null }));

// The photo picker and resizer are native; tests never open them.
jest.mock("expo-image-picker", () => ({ launchImageLibraryAsync: jest.fn(async () => ({ canceled: true, assets: [] })) }));
jest.mock("expo-image-manipulator", () => ({ ImageManipulator: { manipulate: jest.fn() }, SaveFormat: { JPEG: "jpeg" } }));

// Haptics and navigation have no native side in tests; stub them so components render and presses can be checked.
jest.mock("expo-haptics", () => ({
  selectionAsync: jest.fn(),
  impactAsync: jest.fn(),
  notificationAsync: jest.fn(),
  ImpactFeedbackStyle: { Light: "light" },
  NotificationFeedbackType: { Success: "success" },
}));

export const mockPush = jest.fn();
export const mockRedirect = jest.fn();
jest.mock("expo-router", () => ({
  useRouter: () => ({ push: mockPush, back: jest.fn(), replace: jest.fn(), canGoBack: () => true }),
  router: { push: mockPush, back: jest.fn(), replace: jest.fn(), canGoBack: () => false },
  Link: ({ children }: { children: unknown }) => children,
  Redirect: ({ href }: { href: string }) => {
    mockRedirect(href);
    return null;
  },
}));

beforeEach(() => {
  mockPush.mockClear();
  mockRedirect.mockClear();
});

// Observability SDKs need native modules; tests only check that the app calls them safely.
jest.mock("@sentry/react-native", () => ({
  init: jest.fn(),
  wrap: (c: unknown) => c,
  captureException: jest.fn(),
  setUser: jest.fn(),
}));
jest.mock("posthog-react-native", () => jest.fn());
