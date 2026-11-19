import { guestGated } from "@/features/auth/guest";
import { useRef, type ComponentRef } from "react";
import { ScrollView, View } from "react-native";
import Animated, { useAnimatedKeyboard, useAnimatedStyle } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Composer } from "@/components/forms/Composer";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { ASK_NOTE } from "@/constants/copy";
import { Text } from "@/components/ui/Text";
import { AskAnswer } from "@/features/ask/AskAnswer";
import { AskBubble } from "@/features/ask/AskBubble";
import { AskIllustration } from "@/features/ask/AskIllustration";
import { CompareCard } from "@/features/ask/CompareCard";
import { PlanCard } from "@/features/ask/PlanCard";
import { RecentChats } from "@/features/ask/RecentChats";
import { useChat } from "@/features/ask/useChat";

function AskScreen() {
  const chat = useChat();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const empty = chat.messages.length === 0;
  // Lifts the whole screen by the keyboard's height as it moves, minus the home-indicator space the composer already leaves.
  const keyboard = useAnimatedKeyboard();
  const { bottom } = useSafeAreaInsets();
  const lift = useAnimatedStyle(() => ({ paddingBottom: Math.max(0, keyboard.height.value - bottom) }));
  return (
    <Animated.View style={lift} className="flex-1 bg-canvas">
      <AppBar left={<BackButton />} title="Ask" right={<Button size="sm" icon="plus" label="New chat" disabled={empty} onPress={chat.reset} />} />
      <ScrollView ref={scroll} className="flex-1" contentContainerClassName="gap-5 pt-2 pb-6" onContentSizeChange={() => scroll.current?.scrollToEnd()} keyboardDismissMode="on-drag">
        {empty ? (
          <View className="items-center gap-4 pt-10">
            <AskIllustration />
            <Text className="text-title font-semibold">What do you want to know?</Text>
            <Text className="px-4 text-center text-ink-2">Ask about any basket, stock or your portfolio.</Text>
            <Text className="text-caption text-ink-3">{ASK_NOTE}</Text>
            <View className="h-4" />
            {chat.opening ? <Text className="text-ink-2">Opening chat…</Text> : <RecentChats chats={chat.recent} onOpen={chat.open} onDelete={chat.remove} />}
          </View>
        ) : (
          chat.messages.map((m) => (
            <AskBubble key={m.id} role={m.role}>
              <AskAnswer takeaway={m.takeaway} points={m.points} paragraphs={m.paragraphs} />
              {m.compare ? <CompareCard ids={m.compare} /> : null}
              {m.plan ? <PlanCard plan={m.plan} /> : null}
            </AskBubble>
          ))
        )}
        {chat.thinking ? (
          <AskBubble role="assistant">
            <Text className="text-ink-2">Thinking…</Text>
          </AskBubble>
        ) : null}
      </ScrollView>
      {/* In the layout (not floating), so it rides up with the keyboard instead of staying behind it. */}
      <View className="bg-canvas px-4 pt-3 pb-safe-offset-3">
        <Composer placeholder={chat.thinking ? "Ask is thinking…" : "Ask about any basket or stock"} busy={chat.thinking} onSubmit={chat.send} />
      </View>
    </Animated.View>
  );
}

export default guestGated(AskScreen);
