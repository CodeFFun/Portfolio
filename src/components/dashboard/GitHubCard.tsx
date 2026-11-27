import Image from "next/image";
import { FolderGit2 } from "lucide-react";
import type { PortfolioData } from "@/lib/github";
import { formatNumber } from "@/lib/format";
import { LanguageBar } from "../LanguageBar";

export function GitHubCard({ data }: { data: PortfolioData }) {
  const { profile, projects, languages } = data;
  const stars = projects.reduce((n, p) => n + p.stars, 0);
  const stats = [
    { label: "repos", value: profile.publicRepos },
    { label: "followers", value: profile.followers },
    { label: "stars", value: stars },
  ];

  return (
    <section className="card bento__github" aria-labelledby="github-title">
      <h2 id="github-title" className="card__title">
        <FolderGit2 size={15} aria-hidden /> GitHub
      </h2>
      <div className="gh-top">
        <a className="gh-profile" href={profile.url} target="_blank" rel="noreferrer">
          <Image src={profile.avatarUrl} alt="" width={40} height={40} />
          <span>
            <strong>{profile.name}</strong>
            <span className="muted">@{profile.login}</span>
          </span>
        </a>
        <dl className="gh-stats">
          {stats.map((s) => (
            <div key={s.label}>
              <dd>{s.value === null ? "—" : formatNumber(s.value)}</dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
      <LanguageBar languages={languages} legend max={4} />
    </section>
  );
}
