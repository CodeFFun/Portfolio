// The "Currently Working On" card on the home page. Edit this list to update your timeline, newest first.
// status: "now" = working on it, "next" = about to start, "done" = finished.
// The date is only shown once an entry is "done", so add it when you mark something finished.
// Write dates as YYYY-MM-DD; the card shows them as mm/dd/yy.

export type NowEntry = {
  status: "now" | "next" | "done";
  title: string;
  detail?: string;
  date?: string;
  href?: string;
};

const entries: NowEntry[] = [
  // Examples:
  // { status: "now", title: "What I'm working on", detail: "One line about it." },
  // { status: "next", title: "What's coming up" },
  {
    status: "done",
    title: "AI Collusion Research Sprint paper",
    detail: "The Cartel Outlives Its Members, with Apart Research.",
    date: "2026-10-26",
    href: "/research/cartel-outlives-its-members",
  },
];

export const now = { entries };
