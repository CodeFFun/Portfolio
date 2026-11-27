import Image from "next/image";
import { ArrowUpRight, Star, Tag } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Project } from "@/lib/github";
import { formatDate, tagColor } from "@/lib/format";

export function Tags({ tags, limit }: { tags: string[]; limit?: number }) {
  if (!tags.length) return null;
  return (
    <div className="tags">
      <Tag size={15} className="tags__icon" aria-hidden />
      {tags.slice(0, limit).map((t) => (
        <span key={t} className="tag" style={{ "--tag": tagColor(t) } as React.CSSProperties}>
          {t}
        </span>
      ))}
    </div>
  );
}

/**
 * Featured project card: a mock repo window up top, details below.
 * The title link stretches over the whole card (to GitHub); the Live link sits above it.
 */
export function ProjectCard({ project, avatarUrl }: { project: Project; avatarUrl: string }) {
  const lang = project.languages[0];
  return (
    <article className="card project-card">
      <div className="project-card__preview" aria-hidden>
        <div className="mock">
          <div className="mock__bar">
            <span className="mock__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="mock__stars">
              {project.stars} <Star size={11} fill="currentColor" />
            </span>
          </div>
          <p className="mock__path">
            <span className="mock__owner">{siteConfig.githubUser}</span> /{" "}
            <span className="mock__repo">{project.name}</span>
          </p>
          <p className="mock__desc">{project.description}</p>
          <div className="mock__foot">
            <Image src={avatarUrl} alt="" width={22} height={22} className="mock__avatar" />
            {lang && (
              <span className="mock__lang">
                <i style={{ background: lang.color }} />
                <span>{lang.name}</span>
              </span>
            )}
            <span className="mock__date">{formatDate(project.pushedAt)}</span>
          </div>
        </div>
      </div>
      <div className="project-card__body">
        <div className="project-card__head">
          <h3>
            <a className="project-card__link" href={project.url} target="_blank" rel="noreferrer">
              {project.title}
            </a>
          </h3>
          {project.homepage && (
            <a className="live-link" href={project.homepage} target="_blank" rel="noreferrer">
              Live <ArrowUpRight size={13} aria-hidden />
            </a>
          )}
        </div>
        <p className="clamp-2">{project.description}</p>
        <Tags tags={project.tags} limit={4} />
      </div>
    </article>
  );
}
