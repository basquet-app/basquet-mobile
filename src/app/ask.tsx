import { guestGated } from "@/features/auth/guest";
import { useRef, type ComponentRef } from "react";
import { KeyboardAvoidingView, ScrollView, View } from "react-native";
import { Composer } from "@/components/forms/Composer";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { ASK_NOTE, ASK_SUGGESTIONS } from "@/constants/copy";
import { Text } from "@/components/ui/Text";
import { AskAnswer } from "@/features/ask/AskAnswer";
import { AskBubble } from "@/features/ask/AskBubble";
import { AskIllustration } from "@/features/ask/AskIllustration";
import { CompareCard } from "@/features/ask/CompareCard";
import { PlanCard } from "@/features/ask/PlanCard";
import { useChat } from "@/features/ask/useChat";

function AskScreen() {
  const chat = useChat();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const empty = chat.messages.length === 0;
  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-canvas">
      <AppBar left={<BackButton />} title="Ask" right={<Button size="sm" icon="plus" label="New chat" disabled={empty} onPress={chat.reset} />} />
      <ScrollView ref={scroll} className="flex-1" contentContainerClassName="gap-5 pt-2 pb-40" onContentSizeChange={() => scroll.current?.scrollToEnd()} keyboardDismissMode="on-drag">
        {empty ? (
          <View className="items-center gap-4 px-4 pt-10">
            <AskIllustration />
            <Text className="text-title font-semibold">What do you want to know?</Text>
            <Text className="text-center text-ink-2">Ask about any basket, stock or your portfolio.</Text>
            <View className="flex-row flex-wrap justify-center gap-2 pt-2">
              {ASK_SUGGESTIONS.map((s) => (
                <Chip key={s} onPress={() => chat.send(s)}>
                  {s}
                </Chip>
              ))}
            </View>
            <Text className="text-caption text-ink-3">{ASK_NOTE}</Text>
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
      {/* Pinned to the bottom; its fill runs under the home indicator so messages never show behind it. */}
      <View className="absolute inset-x-0 bottom-0 bg-canvas px-4 pt-3 pb-safe-offset-3">
        <Composer placeholder={chat.thinking ? "Ask is thinking…" : "Ask about any basket or stock"} busy={chat.thinking} onSubmit={chat.send} />
      </View>
    </KeyboardAvoidingView>
  );
}

export default guestGated(AskScreen);
