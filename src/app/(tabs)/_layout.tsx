import { NativeTabs } from "expo-router/native-tabs";
import { COLORS, FONT } from "@/constants/theme";

// Native tab bar (Liquid Glass on iOS 26) with SF Symbols; it shrinks while you scroll down.
export default function TabsLayout() {
  return (
    <NativeTabs tintColor={COLORS.lime} labelStyle={{ fontFamily: FONT, fontWeight: "600" }} minimizeBehavior="onScrollDown">
      <NativeTabs.Trigger name="(home)">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: "house", selected: "house.fill" }} md="home" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="baskets">
        <NativeTabs.Trigger.Label>Baskets</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: "basket", selected: "basket.fill" }} md="shopping_basket" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="feed">
        <NativeTabs.Trigger.Label>Feed</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: "person.2", selected: "person.2.fill" }} md="group" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="ask">
        <NativeTabs.Trigger.Label>Ask</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="sparkles" md="auto_awesome" />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="leaderboard">
        <NativeTabs.Trigger.Label>Leaderboard</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: "trophy", selected: "trophy.fill" }} md="trophy" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
