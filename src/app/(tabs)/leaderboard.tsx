import { useState } from "react";
import { View } from "react-native";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Screen } from "@/components/layout/Screen";
import { Section } from "@/components/layout/Section";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { Text } from "@/components/ui/Text";
import { LeaderRow } from "@/features/leaderboard/LeaderRow";
import { RankCard } from "@/features/leaderboard/RankCard";
import { getLeaderboardStats, getMyRank, listAroundMe, listFollowingLeaders, listLeaders } from "@/services/social";
import { getCurrentUser } from "@/services/session";

const VIEWS = ["Global", "Following"] as const;

export default function LeaderboardScreen() {
  const [view, setView] = useState<(typeof VIEWS)[number]>("Global");
  const me = getCurrentUser().handle;
  const mine = getMyRank(me);
  const around = listAroundMe(me);
  const ahead = around.find((l) => mine && l.rank === mine.rank - 1);
  const leaders = view === "Global" ? listLeaders() : listFollowingLeaders(me);

  return (
    <Screen header={<MainAppBar title="Leaderboard" />}>
      {mine ? <RankCard mine={mine} ahead={ahead} investors={getLeaderboardStats().investors} /> : null}
      <SegmentedControl options={VIEWS} value={view} onChange={setView} className="mx-5" />
      <View>
        {leaders.map((l) => (
          <LeaderRow key={l.handle} leader={l} mine={l.handle === me} />
        ))}
      </View>
      {view === "Global" ? (
        <Section title="Around you">
          <View>
            {around.map((l) => (
              <LeaderRow key={l.handle} leader={l} mine={l.handle === me} />
            ))}
          </View>
        </Section>
      ) : null}
      <Text className="px-5 text-small text-ink-3">Ranked by your best basket’s return. Updates every hour.</Text>
    </Screen>
  );
}
