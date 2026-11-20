// Privy's messages are written for developers ("[Input error] `email`: Invalid email address"); people get plain words instead.
const MESSAGES: [RegExp, string][] = [
  [/email and code|invalid.*code|incorrect.*code/i, "That code isn’t right. Check the latest email and try again."],
  [/expired/i, "That code has expired. Go back and send a new one."],
  [/invalid email|email.*invalid/i, "That doesn’t look like an email address."],
  [/too many|rate limit/i, "Too many tries. Wait a minute and try again."],
  [/network|fetch|timed? ?out|offline/i, "Couldn’t reach Basquet. Check your connection and try again."],
];

export function signInErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error ?? "");
  return MESSAGES.find(([pattern]) => pattern.test(message))?.[1] ?? "Couldn’t sign you in. Try again.";
}
