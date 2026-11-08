import { useRef, type ComponentRef } from "react";
import { KeyboardAvoidingView, ScrollView, View } from "react-native";
import { Composer } from "@/components/forms/Composer";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Text } from "@/components/ui/Text";
import { ASK_NOTE } from "@/constants/copy";
import { ASK_FOLLOW_UPS, ASK_SUGGESTIONS } from "@/data/ask";
import { AskAnswer } from "@/features/ask/AskAnswer";
import { AskBubble } from "@/features/ask/AskBubble";
import { AskMark } from "@/features/ask/AskMark";
import { CompareCard } from "@/features/ask/CompareCard";
import { PlanCard } from "@/features/ask/PlanCard";
import { useChat } from "@/features/ask/useChat";

export default function AskScreen() {
  const chat = useChat();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const empty = chat.messages.length === 0;
  return (
    <KeyboardAvoidingView behavior="padding" className="flex-1 bg-canvas">
      <MainAppBar title="Ask" mark={<AskMark />} action={<Button size="sm" icon="plus" label="New chat" disabled={empty} onPress={chat.reset} />} />
      <ScrollView ref={scroll} className="flex-1" contentContainerClassName="gap-5 pt-2 pb-56" onContentSizeChange={() => scroll.current?.scrollToEnd()} keyboardDismissMode="on-drag">
        {empty ? (
          <View className="items-center gap-4 px-4 pt-20">
            <AskMark />
            <Text className="text-title font-semibold">What do you want to know?</Text>
            <Text className="text-center text-ink-2">Ask about any basket, stock or your portfolio.</Text>
            <View className="flex-row flex-wrap justify-center gap-2 pt-2">
              {ASK_SUGGESTIONS.map((s) => (
                <Chip key={s} onPress={() => chat.send(s)}>
                  {s}
                </Chip>
              ))}
            </View>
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
        {!empty && !chat.thinking ? (
          <View className="flex-row flex-wrap gap-2 px-4 pl-15">
            {ASK_FOLLOW_UPS.map((q) => (
              <Chip key={q} onPress={() => chat.send(q)} className="h-9 px-3.5">
                {q}
              </Chip>
            ))}
          </View>
        ) : null}
        {chat.thinking ? (
          <AskBubble role="assistant">
            <Text className="text-ink-2">Thinking…</Text>
          </AskBubble>
        ) : null}
      </ScrollView>
      {/* Pinned above the floating tab bar; messages scroll under it. */}
      <View className="absolute inset-x-0 bottom-safe-offset-20 gap-2 bg-canvas px-4 pt-3">
        <Composer placeholder={chat.thinking ? "Ask is thinking…" : "Ask about any basket or stock"} busy={chat.thinking} onSubmit={chat.send} />
        <Text className="text-center text-caption text-ink-3">{ASK_NOTE}</Text>
      </View>
    </KeyboardAvoidingView>
  );
}
