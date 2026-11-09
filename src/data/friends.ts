import type { Person } from "@/types/person";
import { AMA, LEO, PRIYA, ROHAN, SOFIA } from "./people";

// People you follow who hold each basket, closest friend first; dummy until the social graph exists.
export const FRIENDS_HOLDING: Record<string, Person[]> = {
  "chip-kings": [LEO, AMA, ROHAN],
  "coffee-and-code": [LEO, SOFIA],
  "streaming-wars": [LEO],
  "big-tech-seven": [PRIYA, LEO, AMA, ROHAN],
  "green-grid": [AMA],
  "fintech-rails": [SOFIA, ROHAN],
  "ai-picks-and-shovels": [ROHAN, SOFIA, PRIYA],
};
