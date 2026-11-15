import { useIsGuest } from "@/features/auth/guest";
import { EntryCard } from "./EntryCard";

// Building a basket needs an account, so signed out it isn't offered.
export function BuildCard() {
  return useIsGuest() ? null : <EntryCard icon="plus" title="Build your own basket" detail="Pick stocks and set the weights" href="/build" />;
}
