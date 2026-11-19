import { Pressable, View } from "react-native";
import type { AskChatSummaryDto } from "@/api/types";
import { useDialog } from "@/components/dialogs/dialog-context";
import { GlassList } from "@/components/layout/GlassList";
import { useToast } from "@/components/toasts/toast-context";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { tap } from "@/lib/haptics";
import { timeAgo } from "@/lib/time-ago";

// The newest few; older chats stay saved and on the web.
const SHOWN = 8;

type RecentChatsProps = {
  chats: AskChatSummaryDto[];
  onOpen: (id: string) => void;
  onDelete: (id: string) => Promise<void>;
};

// Your saved Ask chats under the empty state: tap one to pick it up again, or delete it (from every device, so it asks first).
export function RecentChats({ chats, onOpen, onDelete }: RecentChatsProps) {
  const dialog = useDialog();
  const toast = useToast();
  if (!chats.length) return null;

  const confirmDelete = (chat: AskChatSummaryDto) =>
    dialog({
      title: "Delete this chat?",
      message: "It’s removed from Ask on every device. This can’t be undone.",
      buttons: [
        { text: "Delete", style: "destructive", onPress: () => onDelete(chat.id).catch(() => toast({ kind: "err", title: "Couldn’t delete that chat. Try again in a moment." })) },
        { text: "Cancel", style: "cancel" },
      ],
    });

  return (
    <View className="w-full gap-3 px-4">
      <Text className="text-section font-semibold">Recent chats</Text>
      <GlassList radius="lg">
        {chats.slice(0, SHOWN).map((chat) => (
          <View key={chat.id} className="flex-row items-center">
            <Pressable
              onPress={() => {
                tap();
                onOpen(chat.id);
              }}
              className="min-h-15 min-w-0 flex-1 justify-center py-3 pl-4 active:bg-glass-2"
            >
              <Text numberOfLines={1} className="text-control font-semibold">
                {chat.title}
              </Text>
              <Text className="text-small text-ink-2">{timeAgo(chat.updatedAt)}</Text>
            </Pressable>
            <Button size="sm" variant="ghost" icon="trash" label="Delete chat" onPress={() => confirmDelete(chat)} className="mr-2" />
          </View>
        ))}
      </GlassList>
    </View>
  );
}
