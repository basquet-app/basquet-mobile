import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ACCOUNT_GLYPHS } from "@/constants/glyphs-account";
import { EVENT_GLYPHS } from "@/constants/glyphs-events";
import { GLYPHS } from "@/constants/glyphs";
import { MORE_GLYPHS } from "@/constants/glyphs-more";

// Every icon shown in content (notices, activity, Learn, empty states, Settings, intro) must have a duotone glyph; otherwise
// Glyph falls back to the plain line icon and it looks out of place (the old "sold" notice). Brand marks stay as they are.
const BRANDS = new Set(["x-logo"]);
const duotone = new Set([...Object.keys(GLYPHS), ...Object.keys(ACCOUNT_GLYPHS), ...Object.keys(EVENT_GLYPHS), ...Object.keys(MORE_GLYPHS)]);
const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)]));
const content = [
  ...files("src/constants").filter((f) => /lessons|settings/.test(f)),
  ...files("src/features/settings"),
  ...files("src/features/intro"),
  ...files("src").filter((f) => /\.tsx$/.test(f) && readFileSync(f, "utf8").includes("<EmptyState")),
];

describe("duotone icons", () => {
  it("covers every icon used in content", () => {
    const used = new Set<string>();
    for (const f of content) for (const m of readFileSync(f, "utf8").matchAll(/icon[=:]\s*\{?\s*"([a-z0-9-]+)"/g)) used.add(m[1] ?? "");
    for (const name of ["minus", "plus", "swap", "repeat", "alert", "gift", "users", "smile-plus", "trend-up", "trend-down", "trophy", "wallet", "sliders", "check", "copy-trade", "arrow-up"]) used.add(name);
    const missing = [...used].filter((n) => !duotone.has(n) && !BRANDS.has(n));
    expect(missing).toEqual([]);
  });
});
