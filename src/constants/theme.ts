// Raw token values for native APIs that can't take class names (headers, tab bar, SVG); mirror src/global.css.
export const COLORS = {
  canvas: "#0b0c09",
  surface: "#151613",
  surface2: "#1d1e1a",
  ink: "#f4f5f0",
  ink2: "#a6a99e",
  ink3: "#7c7f75",
  lime: "#d4f36b",
  onLime: "#0b0c09",
  onPaper: "#0b0c09",
  down: "#ff7a6b",
  chartMuted: "#3f413a",
  line: "rgba(255, 255, 255, 0.07)",
} as const;

export const FONT = "Inter";

// Stock palette for SVG strokes; same order as the stock-* tokens.
export const STOCK_HEX = {
  1: "#d4f36b",
  2: "#f4f5f0",
  3: "#a8b38a",
  4: "#8f9b55",
  5: "#d9c89e",
  6: "#8a8d84",
  other: "#3f413a",
} as const;
