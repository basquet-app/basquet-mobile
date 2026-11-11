export type AskPlan = { basketId: string; amount: number; cadence: "weekly" | "monthly" };

export type AskMessage = {
  id: string;
  role: "user" | "assistant";
  /** Assistant answers lead with one bold sentence, then a few points; paragraphs become the "Show more" detail. */
  takeaway?: string;
  points?: string[];
  paragraphs: string[];
  /** A recurring buy Ask proposes, shown as a card the user can confirm. */
  plan?: AskPlan;
  /** Basket ids to show side by side under the reply. */
  compare?: [string, string];
};
