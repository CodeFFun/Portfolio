const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string | null | undefined) {
  return iso ? dateFmt.format(new Date(iso)) : "—";
}

/** "2026-10-25" → "10/25/26". Anything not in YYYY-MM-DD form is shown as written. */
export function formatShortDate(ymd: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd);
  return m ? `${m[2]}/${m[3]}/${m[1].slice(2)}` : ymd;
}

export function formatNumber(n: number) {
  return new Intl.NumberFormat("en-US").format(n);
}

const TAG_COLORS = ["pink", "purple", "orange", "green", "teal", "cyan", "blue", "indigo", "yellow", "red"];

/** Stable theme colour per tag name, so a tag looks the same everywhere. */
export function tagColor(tag: string) {
  let h = 0;
  for (const ch of tag) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return `var(--${TAG_COLORS[h % TAG_COLORS.length]})`;
}
