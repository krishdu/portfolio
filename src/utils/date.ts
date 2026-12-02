const MONTH_FMT = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" });

const parseMonth = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, 1);
};

/** "2024-09" → "Sep 2024" */
export const formatMonth = (iso: string) => MONTH_FMT.format(parseMonth(iso));

/** Whole months between two ISO months (end defaults to now). */
const monthsBetween = (start: string, end?: string) => {
  const s = parseMonth(start);
  const e = end ? parseMonth(end) : new Date();
  return (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth()) + (end ? 0 : 1);
};

/** "1 yr 1 mo", "2 yrs 4 mos" — LinkedIn-style tenure. */
export const formatTenure = (start: string, end?: string) => {
  const total = Math.max(1, monthsBetween(start, end));
  const y = Math.floor(total / 12);
  const m = total % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo${m > 1 ? "s" : ""}`);
  return parts.join(" ");
};

/** Completed years since an ISO month. */
export const yearsSince = (start: string) => Math.floor(monthsBetween(start) / 12);
