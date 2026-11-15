import { APP_URL } from "@/constants/env";

const SITE = APP_URL;
const HOST = SITE.replace(/^https?:\/\//, "");
// What share cards print: the domain once there is one, the name alone while the app is on a hosting address.
export const SITE_LABEL = HOST.endsWith(".railway.app") || HOST.startsWith("localhost") ? "basquet" : HOST;

export const basketUrl = (basketId: string) => `${SITE}/baskets/${basketId}`;

export const giftUrl = (code: string) => `${SITE}/gift/${code}`;

// A shared trade's own page, which unfurls on X as the "@you bought …" card.
export const postUrl = (postId: string) => `${SITE}/p/${postId}`;

// X's post composer with the text and link filled in; it opens the X app when installed.
export function xIntentUrl(text: string, url: string) {
  return `https://x.com/intent/post?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
}

export const profileUrl = (handle: string) => `${SITE}/people/${handle}`;
