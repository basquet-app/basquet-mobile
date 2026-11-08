export function hashString(value: string) {
  let x = 0;
  for (let i = 0; i < value.length; i++) x = (x * 31 + value.charCodeAt(i)) >>> 0;
  return x;
}

export function initials(name: string) {
  const parts = name.replace(/^@/, "").trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "?";
  const second = parts[1]?.[0] ?? "";
  return (first + second).toUpperCase();
}

export function atHandle(handle?: string) {
  return handle ? `@${handle.replace(/^@/, "")}` : "";
}

// Shortens a wallet address to 0x1234…abcd.
export function shortAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}
