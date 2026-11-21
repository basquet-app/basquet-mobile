export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "now", "5m", "3h", "2d", then a date like "Nov 4": the short times posts and notifications show.
export function timeAgo(iso: string, now = Date.now()) {
  const date = new Date(iso);
  const minutes = Math.floor((now - date.getTime()) / 60_000);
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m`;
  if (minutes < 60 * 24) return `${Math.floor(minutes / 60)}h`;
  if (minutes < 60 * 24 * 7) return `${Math.floor(minutes / (60 * 24))}d`;
  return `${MONTHS[date.getMonth()]} ${date.getDate()}`;
}

// Whether a time falls on today's calendar date, for Today / Earlier groups.
export function isToday(iso: string, now = new Date()) {
  return new Date(iso).toDateString() === now.toDateString();
}

// "Mon, Nov 10" for a next-run date.
export function shortDay(iso: string) {
  const date = new Date(iso);
  return `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][date.getDay()]}, ${MONTHS[date.getMonth()]} ${date.getDate()}`;
}
