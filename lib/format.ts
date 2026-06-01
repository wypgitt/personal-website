const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * Format an ISO `YYYY-MM-DD` date as "May 15, 2026" without timezone drift
 * (parsing via `new Date('2026-05-15')` would shift to the prior day in
 * negative UTC offsets, so we read the parts directly).
 */
export function formatDate(iso: string): string {
  if (!iso) return "";
  const parts = iso.split("-").map(Number);
  const [year, month, day] = parts;
  if (!year || !month || !day || month < 1 || month > 12) return iso;
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}
