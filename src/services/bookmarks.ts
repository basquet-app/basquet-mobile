import { createSetStore } from "@/lib/set-store";

// Baskets you saved for later; one is saved to start so the Saved shelf shows.
const store = createSetStore(["fintech-rails"]);

export const useBookmarks = store.use;
export const toggleBookmark = store.toggle;
