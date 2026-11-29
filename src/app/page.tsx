import Link from "next/link";
import { ArrowRight, FlaskConical, Star } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getPortfolioData } from "@/lib/github";
import { ProjectCard } from "@/components/ProjectCard";
import { ResearchCard } from "@/components/ResearchCard";
import { SocialLinks } from "@/components/SocialLinks";
import { ThemeCard } from "@/components/dashboard/ThemeCard";
import { ConnectCard } from "@/components/dashboard/ConnectCard";
import { LocationCard } from "@/components/dashboard/LocationCard";
import { CommitsCard } from "@/components/dashboard/CommitsCard";
import { GitHubCard } from "@/components/dashboard/GitHubCard";
import { NowCard } from "@/components/dashboard/NowCard";

const ROLES = [
  { label: "AI/ML Engineer", color: "var(--purple)" },
  { label: "Aspiring AI Safety Researcher", color: "var(--green)" },
  { label: "Full-Stack Developer", color: "var(--blue)" },
];

export default async function Home() {
  const data = await getPortfolioData();
  const repoUrl = (name: string) => `https://github.com/${siteConfig.githubUser}/${name}`;

  return (
    <>
      <section className="hero">
        <h1>
          Hey! I&apos;m <span className="hero__name">{siteConfig.name}</span>
        </h1>
        <p className="hero__lead">
          I build <strong className="hl">machine-learning</strong> systems and{" "}
          <strong className="hl">full-stack</strong> products, and I&apos;m getting into{" "}
          <Link href="/research">AI safety research</Link>, with two papers from Apart Research hackathons so far
          on AI agents that collude. Lately I&apos;ve been training neural networks that{" "}
          <a href={repoUrl("simulation_basketball")} target="_blank" rel="noreferrer">simulate</a> and{" "}
          <a href={repoUrl("basketball_prediction")} target="_blank" rel="noreferrer">predict</a> basketball, and
          building <a href={repoUrl("FormFlow")} target="_blank" rel="noreferrer">FormFlow</a>, a form builder SaaS
          with teams and billing. I&apos;m currently based in <strong className="hl">{siteConfig.location}</strong>.
        </p>
        <div className="hero__links">
          <SocialLinks />
          <span className="divider" aria-hidden>|</span>
          <Link href="/about" className="hero__more">
            More about me <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
        <ul className="stack" aria-label="Roles">
          {ROLES.map((s, i) => (
            <li key={s.label}>
              {i > 0 && <span className="stack__slash" aria-hidden>/</span>}
              <span className="stack__dot" style={{ background: s.color }} aria-hidden />
              {s.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="projects-title">
        <div className="section__head">
          <h2 id="projects-title">
            <Star size={26} aria-hidden /> Featured Projects
          </h2>
          <Link href="/projects" className="link">
            View all <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
        <div className="projects-grid">
          {data.projects.map((p) => (
            <ProjectCard key={p.name} project={p} avatarUrl={data.profile.avatarUrl} />
          ))}
        </div>
      </section>

      <section id="research" className="section" aria-labelledby="research-title">
        <div className="section__head">
          <h2 id="research-title">
            <FlaskConical size={26} aria-hidden /> Research
          </h2>
          <Link href="/research" className="link">
            View all <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
        <div className="research-list">
          {siteConfig.research.map((r) => (
            <ResearchCard key={r.slug} item={r} />
          ))}
        </div>
      </section>

      <section id="dashboard" className="section bento" aria-label="Dashboard">
        <ThemeCard />
        <ConnectCard />
        <LocationCard />
        {/* GitHub and Commits stack on the left; Now spans both rows on the right. */}
        <GitHubCard data={data} />
        <NowCard />
        <CommitsCard commits={data.recentCommits} />
      </section>
    </>
  );
}
