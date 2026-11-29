import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Download, FileText, FlaskConical, Lightbulb, TriangleAlert } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon } from "@/components/BrandIcons";
import { Tags } from "@/components/ProjectCard";

type Props = { params: Promise<{ slug: string }> };

const findPaper = (slug: string) => siteConfig.research.find((r) => r.slug === slug);

export function generateStaticParams() {
  return siteConfig.research.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const paper = findPaper((await params).slug);
  return paper ? { title: paper.title, description: paper.abstract.slice(0, 200) } : {};
}

async function Paper({ params }: Props) {
  const paper = findPaper((await params).slug);
  if (!paper) notFound();

  const { event } = paper;
  const fileName = `${paper.slug}.pdf`;

  return (
    <article className="paper-page">
      <header className="paper-hero">
        <p className="research-card__event">
          <FlaskConical size={13} aria-hidden />
          {event.url ? (
            <a href={event.url} target="_blank" rel="noreferrer">
              {event.organizer} · {event.name}
            </a>
          ) : (
            `${event.organizer} · ${event.name}`
          )}
          <span className="paper-hero__track">{event.track}</span>
        </p>
        <h1>{paper.title}</h1>
        <ul className="paper-hero__authors">
          {paper.authors.map((a) => (
            <li key={a.name}>
              <strong className={a.name === siteConfig.name ? "accent" : undefined}>{a.name}</strong>
              <span>{a.affiliation}</span>
            </li>
          ))}
        </ul>
        <p className="paper-hero__meta">
          {paper.kind} · {paper.date} · <span>not peer-reviewed</span>
        </p>
        <div className="paper-hero__actions">
          <a className="btn" href={paper.pdf} download={fileName}>
            <Download size={15} aria-hidden /> Download PDF
          </a>
          <a className="btn btn--ghost" href={paper.pdf} target="_blank" rel="noreferrer">
            <FileText size={15} aria-hidden /> View PDF
          </a>
          {paper.code && (
            <a className="btn btn--ghost" href={paper.code} target="_blank" rel="noreferrer">
              <GithubIcon size={15} /> Code &amp; data
            </a>
          )}
          {event.submission && (
            <a className="btn btn--ghost" href={event.submission} target="_blank" rel="noreferrer">
              <ArrowUpRight size={15} aria-hidden /> {event.organizer} submission
            </a>
          )}
        </div>
      </header>

      <section className="paper-section">
        <h2>Hackathon topic</h2>
        <p>
          <strong className="hl">{event.track}.</strong> {event.question}
        </p>
        {(event.team || event.submitted) && (
          <p className="paper-section__note">
            Submitted to the {event.name}
            {event.team && ` by team ${event.team}`}
            {event.submitted && ` on ${event.submitted}`}.
          </p>
        )}
        {event.note && <p className="paper-section__note">{event.note}</p>}
      </section>

      <section className="paper-section">
        <h2>Abstract</h2>
        <p>{paper.abstract}</p>
      </section>

      <section className="paper-section">
        <h2>
          <Lightbulb size={18} aria-hidden /> Key findings
        </h2>
        <ol className="findings">
          {paper.findings.map((f) => (
            <li key={f.title} className="card">
              <h3>{f.title}</h3>
              <p>{f.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {paper.figures.map((fig) => (
        <figure key={fig.src} className="paper-figure">
          <a href={fig.src} target="_blank" rel="noreferrer" aria-label={`Open full-size: ${fig.alt}`}>
            <Image src={fig.src} alt={fig.alt} width={fig.width} height={fig.height} sizes="(max-width: 900px) 100vw, 868px" />
          </a>
          <figcaption>{fig.caption}</figcaption>
        </figure>
      ))}

      <section className="paper-section">
        <h2>
          <TriangleAlert size={18} aria-hidden /> Limitations
        </h2>
        <ul className="cv-points">
          {paper.limitations.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <section className="paper-section">
        <h2>Conclusion</h2>
        <p>{paper.conclusion}</p>
      </section>

      <footer className="paper-foot">
        <Tags tags={paper.tags} />
        <a className="link" href={paper.pdf} target="_blank" rel="noreferrer">
          Read the full paper <ArrowUpRight size={14} aria-hidden />
        </a>
      </footer>
    </article>
  );
}

export default function PaperPage(props: Props) {
  return (
    <div className="page">
      <Link href="/research" className="hero__more paper-back">
        <ArrowLeft size={14} aria-hidden /> All research
      </Link>
      <Suspense fallback={<p className="muted">Loading paper…</p>}>
        <Paper {...props} />
      </Suspense>
    </div>
  );
}
