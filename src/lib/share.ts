const SITE = "https://basquet.app";

export const basketUrl = (basketId: string) => `${SITE}/baskets/${basketId}`;

export const giftUrl = (code: string) => `${SITE}/gift/${code}`;

// X's post composer with the text and link filled in; it opens the X app when installed.
export function xIntentUrl(text: string, url: string) {
  return `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
}
