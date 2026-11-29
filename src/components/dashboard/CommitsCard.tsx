import { Activity, ExternalLink } from "lucide-react";
import type { Commit } from "@/lib/github";
import { siteConfig } from "@/config/site";

export function CommitsCard({ commits }: { commits: Commit[] }) {
  return (
    <section className="card bento__commits" aria-labelledby="commits-title">
      <div className="card__head">
        <h2 id="commits-title" className="card__title">
          <Activity size={15} aria-hidden /> Recent Commits
        </h2>
        <span className="card__hint" title="My latest commits across all public repositories">
          [all repos]
        </span>
      </div>

      {commits.length ? (
        <ul className="commits">
          {commits.map((c) => (
            <li key={c.sha}>
              <a href={c.url} target="_blank" rel="noreferrer">
                <strong>{c.repo}:</strong> <span className="commits__msg">{c.message}</span>
              </a>
              {c.additions !== undefined && (
                <span className="commits__stat">
                  <span className="plus">+{c.additions}</span> / <span className="minus">-{c.deletions}</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="muted">Commits will appear once GitHub is reachable.</p>
      )}

      <a className="link card__foot" href={`https://github.com/${siteConfig.githubUser}`} target="_blank" rel="noreferrer">
        View on GitHub <ExternalLink size={12} aria-hidden />
      </a>
    </section>
  );
}
