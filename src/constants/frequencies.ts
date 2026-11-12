export const FREQUENCIES = [
  { value: "once", label: "One time" },
  { value: "Monday", label: "Weekly" },
  { value: "1st of the month", label: "Monthly" },
];

export const CADENCE: Record<string, "weekly" | "monthly"> = { Monday: "weekly", "1st of the month": "monthly" };

export function frequencyCta(frequency: string) {
  if (frequency === "Monday") return "every week";
  if (frequency === "1st of the month") return "every month";
  return "";
}
