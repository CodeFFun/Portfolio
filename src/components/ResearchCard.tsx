import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FlaskConical } from "lucide-react";
import type { ResearchItem } from "@/config/site";
import { siteConfig } from "@/config/site";
import { Tags } from "./ProjectCard";

/** Wide research card: lead figure on the left, hackathon, topic and abstract on the right. */
export function ResearchCard({ item }: { item: ResearchItem }) {
  const figure = item.figures[0];
  const href = `/research/${item.slug}`;

  return (
    <article className="card research-card">
      {figure && (
        <div className="research-card__figure" aria-hidden>
          <Image src={figure.src} alt="" width={figure.width} height={figure.height} sizes="(max-width: 760px) 100vw, 320px" />
        </div>
      )}
      <div className="research-card__body">
        <p className="research-card__event">
          <FlaskConical size={13} aria-hidden /> {item.event.organizer} · {item.event.name}
          <span>{item.date}</span>
        </p>
        <h3>
          <Link className="project-card__link" href={href}>
            {item.title}
          </Link>
        </h3>
        <p className="research-card__authors">
          {item.authors.map((a, i) => (
            <span key={a.name}>
              {i > 0 && ", "}
              {a.name === siteConfig.name ? <strong>{a.name}</strong> : a.name}
            </span>
          ))}
        </p>
        <p className="research-card__topic">
          <span>{item.event.track}</span> {item.event.question}
        </p>
        <p className="research-card__abstract">{item.abstract}</p>
        <div className="research-card__foot">
          <Tags tags={item.tags} limit={3} />
          <span className="research-card__actions">
            {item.event.submission && (
              <a className="live-link" href={item.event.submission} target="_blank" rel="noreferrer">
                On {item.event.organizer} <ArrowUpRight size={13} aria-hidden />
              </a>
            )}
            <span className="research-card__cta">
              Read paper <ArrowRight size={14} aria-hidden />
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
