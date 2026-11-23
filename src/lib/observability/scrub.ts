// A gift link is a secret anyone can claim with, so gift codes (and, to be safe, emails and wallet addresses) are cut
// from anything that leaves for analytics or error reports. The web app keeps the same rules in src/lib/scrub.ts.
const RULES: [RegExp, string][] = [
  // After /gift/, /gifts/ or /claim/ in a path or deep link; the sent and received lists aren't codes.
  [/\/(gifts?|claim)\/(?!(?:sent|received)(?![^/?#&\s]))[^/?#&\s]+/gi, "/$1/:code"],
  // The same path URL-encoded inside another link (?next=%2Fgift%2FCODE, the sign-in return).
  [/%2F(gifts?|claim)%2F(?!(?:sent|received)(?![^&#%\s]))[^&#%\s]+/gi, "%2F$1%2F:code"],
  // A bare code anywhere else: 26 characters from the gift alphabet.
  [/\b[2-9A-HJKMNP-Z]{26}\b/g, ":code"],
  [/[\w.+-]+(?:@|%40)[\w-]+(?:\.[\w-]+)+/gi, ":email"],
  [/\b0x[0-9a-f]{40}(?![0-9a-f])/gi, ":address"],
];

export const scrubText = (text: string) => RULES.reduce((out, [pattern, to]) => out.replace(pattern, to), text);

const isPlain = (value: object) => Array.isArray(value) || Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null;

// Every string inside plain objects and arrays, a few levels deep; dates and class instances are left as they are.
export function scrubDeep<T>(value: T, depth = 0): T {
  if (typeof value === "string") return scrubText(value) as T;
  if (!value || typeof value !== "object" || depth > 8 || !isPlain(value)) return value;
  if (Array.isArray(value)) return value.map((item) => scrubDeep(item, depth + 1)) as T;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, scrubDeep(item, depth + 1)])) as T;
}
