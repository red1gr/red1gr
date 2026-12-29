const DAY_MS = 86_400_000;

export const escapeXml = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function truncate(value, max) {
  const chars = Array.from(String(value ?? ""));
  return chars.length > max ? `${chars.slice(0, max - 1).join("")}…` : chars.join("");
}

export function duration(ms) {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function timeAgo(date, now = Date.now()) {
  const days = Math.max(0, Math.floor((now - Date.parse(date)) / DAY_MS));
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return months === 1 ? "1 month ago" : `${months} months ago`;
  return days < 730 ? "1 year ago" : `${Math.floor(days / 365)} years ago`;
}
