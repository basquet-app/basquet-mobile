import { useState } from "react";
import { View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { RankingRow } from "@/features/leaderboard/RankingRow";
import { listAroundMe, listFollowingLeaders, listLeaders } from "@/services/leaderboard";
import { useCurrentUser } from "@/services/session";

const TABS = ["Everyone", "Following"] as const;

// Parked for later (not routed): the web phone leaderboard: pill switch, the top of the table, then the spots around you.
export function LeaderboardScreen() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Everyone");
  const me = useCurrentUser().handle;
  const top = listLeaders();
  const nearby = listAroundMe(me).filter((l) => !top.some((t) => t.handle === l.handle));
  const rows = tab === "Everyone" ? [...top, ...nearby] : listFollowingLeaders(me);
  return (
    <Screen header={<MainAppBar title="Leaderboard" />} className="gap-4">
      <SegmentedControl block options={TABS} value={tab} onChange={(v) => setTab(v as (typeof TABS)[number])} className="mx-4 mt-2" />
      <View className="px-1">
        {rows.map((l) => (
          <RankingRow key={l.handle} leader={l} you={l.handle === me} />
        ))}
      </View>
    </Screen>
  );
}
