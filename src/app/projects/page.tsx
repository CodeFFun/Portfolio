import type { Metadata } from "next";
import { ExternalLink, GitFork, Globe, Star, CalendarDays, GitCommitHorizontal } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { LanguageBar } from "@/components/LanguageBar";
import { Tags } from "@/components/ProjectCard";
import { getPortfolioData } from "@/lib/github";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects pulled live from GitHub.",
};

export default async function ProjectsPage() {
  const { projects } = await getPortfolioData();

  return (
    <div className="page">
      <header className="page__head">
        <p className="prompt">$ ls ~/projects</p>
        <h1>Projects</h1>
        <p className="muted">Pulled from GitHub and refreshed every hour.</p>
      </header>

      <div className="project-list">
        {projects.map((p) => (
          <article key={p.name} className="card project-detail">
            <header className="project-detail__head">
              <h2>{p.title}</h2>
              <div className="project-detail__links">
                {p.homepage && (
                  <a href={p.homepage} target="_blank" rel="noreferrer" className="link">
                    <Globe size={14} aria-hidden /> Live
                  </a>
                )}
                <a href={p.url} target="_blank" rel="noreferrer" className="link">
                  <GithubIcon size={14} /> Source <ExternalLink size={12} aria-hidden />
                </a>
              </div>
            </header>

            <p>{p.description}</p>

            <ul className="project-detail__stats">
              <li title="Stars"><Star size={14} aria-hidden /> {p.stars}</li>
              <li title="Forks"><GitFork size={14} aria-hidden /> {p.forks}</li>
              <li title="Last push"><CalendarDays size={14} aria-hidden /> updated {formatDate(p.pushedAt)}</li>
            </ul>

            {p.languages.length > 0 && <LanguageBar languages={p.languages} legend />}

            {p.recentCommits.length > 0 && (
              <div>
                <h3 className="project-detail__sub">Recent commits</h3>
                <ul className="commit-log">
                  {p.recentCommits.slice(0, 3).map((c) => (
                    <li key={c.sha}>
                      <GitCommitHorizontal size={14} aria-hidden />
                      <a href={c.url} target="_blank" rel="noreferrer">
                        <code>{c.sha.slice(0, 7)}</code> {c.message}
                      </a>
                      <time className="muted">{formatDate(c.date)}</time>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Tags tags={p.tags} />
          </article>
        ))}
      </div>
    </div>
  );
}
