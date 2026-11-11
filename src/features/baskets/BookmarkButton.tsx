import { Pressable } from "react-native";
import { useToast } from "@/components/toasts/toast-context";
import { GlassSurface } from "@/components/ui/GlassSurface";
import { Icon } from "@/components/ui/Icon";
import { tap } from "@/lib/haptics";
import { useBookmarks, useToggleBookmark } from "@/services/bookmarks";
import type { Basket } from "@/types/basket";

// Save a basket for later from its header: a glass circle with the bookmark, filled lime once saved.
export function BookmarkButton({ basket }: { basket: Basket }) {
  const toast = useToast();
  const saved = useBookmarks().includes(basket.id);
  const toggleBookmark = useToggleBookmark();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={saved ? "Remove from saved" : "Save basket"}
      accessibilityState={{ selected: saved }}
      onPress={() => {
        tap();
        toggleBookmark(basket.id)
          .then((now) => toast({ kind: "ok", title: now ? "Saved" : "Removed from saved", description: now ? `${basket.name} is in your Saved baskets.` : undefined }))
          .catch((e: Error) => toast({ kind: "err", title: "Couldn’t update", description: e.message }));
      }}
      className="size-11 items-center justify-center rounded-full active:opacity-80"
    >
      <GlassSurface variant="clear" shape="circle" />
      <Icon name="bookmark" size={20} filled={saved} className={saved ? "text-lime" : "text-ink"} />
    </Pressable>
  );
}
