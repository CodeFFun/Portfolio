import Link from "next/link";
import { Check, Rocket } from "lucide-react";
import { now, type NowEntry } from "@/config/now";
import { formatShortDate } from "@/lib/format";
import { CollabLink } from "./CollabLink";

const LABELS: Record<NowEntry["status"], string> = { now: "now", next: "up next", done: "done" };

/** "Currently working on" timeline, driven by src/config/now.ts. */
export function NowCard() {
  return (
    <section className="card bento__now" aria-labelledby="now-title">
      <div className="card__head">
        <h2 id="now-title" className="card__title">
          <Rocket size={15} aria-hidden /> Currently Working On
        </h2>
        <CollabLink />
      </div>

      {now.entries.length === 0 && <p className="muted now-empty">Nothing to share right now. Check back soon.</p>}

      <ol className="now-list" hidden={now.entries.length === 0}>
        {now.entries.map((e) => {
          const title = e.href ? (
            <Link href={e.href} className="now-list__link">
              {e.title}
            </Link>
          ) : (
            e.title
          );
          return (
            <li key={e.title} className={`now-list__item now-list__item--${e.status}`}>
              <span className="now-list__dot" aria-hidden>
                {e.status === "done" && <Check size={10} strokeWidth={3} />}
              </span>
              <div className="now-list__head">
                <span className="now-list__status">{LABELS[e.status]}</span>
                {/* Dates only mark finished work. */}
                {e.status === "done" && e.date && <time dateTime={e.date}>{formatShortDate(e.date)}</time>}
              </div>
              <p className="now-list__title">{title}</p>
              {e.detail && <p className="now-list__detail">{e.detail}</p>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
