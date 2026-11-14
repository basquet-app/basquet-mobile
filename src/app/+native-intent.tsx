// app.basquet.trade links that iOS hands to the app: web paths mapped to the app's screens; anything else opens Home.
const ROUTES: [RegExp, (id: string) => string][] = [
  [/^\/gift\/([A-Za-z0-9-]+)\/?$/, (code) => `/claim/${code}`],
  [/^\/baskets\/([A-Za-z0-9-]+)\/?$/, (id) => `/basket/${id}`],
];

export function redirectSystemPath({ path }: { path: string; initial: boolean }) {
  try {
    const pathname = path.startsWith("http") ? new URL(path).pathname : path;
    for (const [pattern, to] of ROUTES) {
      const match = pathname.match(pattern);
      if (match) return to(match[1]);
    }
    return path.startsWith("http") ? "/" : path;
  } catch {
    return "/";
  }
}
