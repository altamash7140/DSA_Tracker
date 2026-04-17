/**
 * Returns today's date as YYYY-MM-DD string
 */
export function today() {
  return new Date().toISOString().split('T')[0];
}

/**
 * Adds N days to a date string, returns YYYY-MM-DD
 */
export function addDays(dateStr, days) {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

/**
 * Returns difference in days (a - b)
 */
export function diffDays(a, b) {
  return Math.floor((new Date(a) - new Date(b)) / (1000 * 60 * 60 * 24));
}

/**
 * Formats a date string to a short readable format (e.g. "Apr 5")
 */
export function fmtDate(dateStr) {
  if (!dateStr) return '';
  const dt = new Date(dateStr);
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/**
 * Returns the day abbreviation for a date string
 */
export function dayLabel(dateStr) {
  return ['S', 'M', 'T', 'W', 'T', 'F', 'S'][new Date(dateStr).getDay()];
}
