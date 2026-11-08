import type { Person } from "./person";
import type { AllocationItem } from "./stock";

export type Reaction = {
  emoji: string;
  label: string;
  count: number;
  mine?: boolean;
};

export type PostSubject = {
  type: "basket" | "stock";
  id: string;
  name: string;
};

export type SubjectPreview = {
  href?: string;
  caption: string;
  returnPct: number;
  period: string;
  items: AllocationItem[];
};

export type Post = {
  id: string;
  author: Person;
  time: string;
  action: string;
  subject: PostSubject;
  preview?: SubjectPreview;
  body: string;
  reactions: Reaction[];
};

export type Leader = Person & {
  rank: number;
  basketName: string;
  returnPct: number;
  /** Places gained (+) or lost (−) since last week. */
  rankChange?: number;
  basketId?: string;
  items?: AllocationItem[];
  holders?: number;
};

export type LeaderboardStats = {
  investors: number;
  baskets: number;
};
