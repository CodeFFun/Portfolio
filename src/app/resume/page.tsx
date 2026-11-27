import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Download,
  FileText,
  FolderGit2,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { resume, type ResumeEntry } from "@/config/resume";
import { getPortfolioData } from "@/lib/github";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${siteConfig.name}.`,
};

// Checked at build time; add the PDF to /public and rebuild to publish it.
const hasPdf = existsSync(join(process.cwd(), "public", siteConfig.resume));
const downloadName = `${siteConfig.name.replace(/\s+/g, "-")}-Resume.pdf`;
const SHOWN_POINTS = 3;

function SectionTitle({ icon: Icon, children }: { icon: typeof Award; children: React.ReactNode }) {
  return (
    <h2 className="cv-section__title">
      <Icon size={18} aria-hidden /> {children}
    </h2>
  );
}

function Timeline({ entries }: { entries: ResumeEntry[] }) {
  return (
    <ol className="timeline">
      {entries.map((e) => (
        <li key={e.title + e.org} className="timeline__item">
          <div className="timeline__head">
            <div>
              <h3>{e.title}</h3>
              <p className="timeline__org">{e.org}</p>
            </div>
            <p className="timeline__meta">
              {e.dates}
              <span>{e.place}</span>
            </p>
          </div>
          {e.points && (
            <ul className="cv-points">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}

export default async function ResumePage() {
  const { profile } = await getPortfolioData();
  const { email, github, linkedin } = siteConfig.links;

  return (
    <div className="page cv">
      <header className="card cv-hero">
        <Image src={profile.avatarUrl} alt="" width={72} height={72} className="cv-hero__avatar" priority />
        <div className="cv-hero__info">
          <p className="prompt">$ cat ~/resume</p>
          <h1>{siteConfig.name}</h1>
          <ul className="cv-hero__contact">
            <li>
              <MapPin size={14} aria-hidden /> {siteConfig.location}
            </li>
            {email && (
              <li>
                <a href={`mailto:${email}`} target="_blank" rel="noreferrer">
                  <Mail size={14} aria-hidden /> {email}
                </a>
              </li>
            )}
            <li>
              <a href={github} target="_blank" rel="noreferrer">
                <GithubIcon size={14} /> {siteConfig.githubUser}
              </a>
            </li>
            {linkedin && (
              <li>
                <a href={linkedin} target="_blank" rel="noreferrer">
                  <LinkedinIcon size={14} /> LinkedIn
                </a>
              </li>
            )}
          </ul>
        </div>
        {hasPdf && (
          <div className="cv-hero__actions">
            <a className="btn" href={siteConfig.resume} download={downloadName}>
              <Download size={15} aria-hidden /> Download PDF
            </a>
            <a className="btn btn--ghost" href={siteConfig.resume} target="_blank" rel="noreferrer">
              <FileText size={15} aria-hidden /> View PDF
            </a>
          </div>
        )}
      </header>

      <section className="cv-section" aria-label="Experience">
        <SectionTitle icon={BriefcaseBusiness}>Experience</SectionTitle>
        <Timeline entries={resume.experience} />
      </section>

      <section className="cv-section" aria-label="Education">
        <SectionTitle icon={GraduationCap}>Education</SectionTitle>
        <Timeline entries={resume.education} />
      </section>

      <section className="cv-section" aria-label="Projects">
        <SectionTitle icon={FolderGit2}>Projects</SectionTitle>
        <div className="cv-projects">
          {resume.projects.map((p) => (
            <article key={p.name} className="card cv-project">
              <div className="cv-project__head">
                <h3>{p.name}</h3>
                <div className="cv-project__links">
                  <a className="live-link" href={p.live} target="_blank" rel="noreferrer">
                    Live <ArrowUpRight size={13} aria-hidden />
                  </a>
                  <a className="cv-project__repo" href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.name} on GitHub`}>
                    <GithubIcon size={16} />
                  </a>
                </div>
              </div>
              <ul className="cv-stack" aria-label="Tech">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <ul className="cv-points">
                {p.points.slice(0, SHOWN_POINTS).map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              {p.points.length > SHOWN_POINTS && (
                <details className="cv-more">
                  <summary>
                    <span className="cv-more__open">Show {p.points.length - SHOWN_POINTS} more highlights</span>
                    <span className="cv-more__close">Show less</span>
                  </summary>
                  <ul className="cv-points">
                    {p.points.slice(SHOWN_POINTS).map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </details>
              )}
            </article>
          ))}
        </div>
      </section>

      <div className="cv-grid">
        <section className="cv-section" aria-label="Skills">
          <SectionTitle icon={Wrench}>Skills</SectionTitle>
          <div className="card cv-skills">
            {resume.skills.map((g) => (
              <div key={g.group} className="cv-skills__row">
                <h3>{g.group}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s} className={resume.advanced.includes(s) ? "is-advanced" : undefined}>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="cv-skills__legend">
              <span className="is-advanced" aria-hidden /> advanced
            </p>
          </div>
        </section>

        <section className="cv-section" aria-label="Languages">
          <SectionTitle icon={Languages}>Languages</SectionTitle>
          <ul className="card cv-langs">
            {resume.languages.map((l) => (
              <li key={l.name}>
                <strong>{l.name}</strong>
                <span>{l.level}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="cv-section" aria-label="Certifications">
        <SectionTitle icon={Award}>Certifications</SectionTitle>
        <div className="cv-certs">
          {resume.certifications.map((group) => (
            <div key={group.issuer} className="card cv-certs__group">
              <h3>{group.issuer}</h3>
              <ul>
                {group.items.map((c) => (
                  <li key={c.name}>
                    <span>{c.name}</span>
                    <time>{c.year}</time>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
