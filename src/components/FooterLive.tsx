"use client";

import { useEffect, useState } from "react";
import { Clock, Eye } from "lucide-react";
import { siteConfig } from "@/config/site";
import { counter } from "@/lib/counter";
import { formatNumber } from "@/lib/format";
import { useNow } from "@/lib/hooks";

const pageStart = typeof window === "undefined" ? 0 : Date.now();

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Time spent on the site + global page views. */
export function FooterLive() {
  const now = useNow();
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let counted = false;
    try {
      counted = sessionStorage.getItem("viewed") === "1";
      sessionStorage.setItem("viewed", "1");
    } catch {
      // Ignore blocked storage.
    }
    counter("views", !counted).then(setViews);
  }, []);

  const secs = now && pageStart ? Math.max(0, Math.floor((now - pageStart) / 1000)) : 0;

  return (
    <>
      <span className="footer__stat" title="Time on this site">
        <Clock size={13} aria-hidden /> <span className="accent">{pad(Math.floor(secs / 60))}:{pad(secs % 60)}</span>
      </span>
      {siteConfig.counterNamespace && (
        <>
          <span className="footer__sep" aria-hidden>·</span>
          <span className="footer__stat">
            <Eye size={13} aria-hidden /> {views === null ? "∞" : formatNumber(views)} {views === 1 ? "view" : "views"}
          </span>
        </>
      )}
    </>
  );
}
