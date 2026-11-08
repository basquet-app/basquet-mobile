export const FREQUENCIES = [
  { value: "once", label: "One time" },
  { value: "Monday", label: "Weekly" },
  { value: "1st of the month", label: "Monthly" },
];

export function frequencyCta(frequency: string) {
  if (frequency === "Monday") return "every week";
  if (frequency === "1st of the month") return "every month";
  return "";
}
