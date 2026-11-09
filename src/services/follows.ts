import { FOLLOWING } from "@/data/social";
import { createSetStore } from "@/lib/set-store";

// Handles of people you follow.
const store = createSetStore(FOLLOWING);

export const useFollowing = store.use;
export const toggleFollow = store.toggle;
