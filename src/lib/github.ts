import { cacheLife, cacheTag } from "next/cache";
import { siteConfig, type ProjectMeta } from "@/config/site";

const API = "https://api.github.com";

// GitHub linguist colours for the languages these repos use.
const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  HTML: "#e34c26",
  CSS: "#663399",
  Shell: "#89e051",
  Dockerfile: "#384d54",
};

export function languageColor(name: string) {
  return LANGUAGE_COLORS[name] ?? "#8b949e";
}

export type Language = { name: string; bytes: number; percent: number; color: string };

export type Commit = {
  repo: string;
  sha: string;
  message: string;
  url: string;
  date: string;
  additions?: number;
  deletions?: number;
};

export type Project = {
  name: string;
  title: string;
  description: string;
  url: string;
  homepage: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  language: string;
  languages: Language[];
  tags: string[];
  createdAt: string | null;
  pushedAt: string | null;
  recentCommits: Commit[];
};

export type Profile = {
  login: string;
  name: string;
  avatarUrl: string;
  url: string;
  publicRepos: number | null;
  followers: number | null;
};

export type PortfolioData = {
  profile: Profile;
  projects: Project[];
  recentCommits: Commit[];
  languages: Language[];
  fetchedAt: string;
  live: boolean;
};

type RepoResponse = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  topics?: string[];
  created_at: string;
  pushed_at: string;
};

type CommitResponse = {
  sha: string;
  html_url: string;
  commit: { message: string; author: { date: string } | null };
  stats?: { additions: number; deletions: number };
};

type UserResponse = {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
};

async function gh<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": `${siteConfig.githubUser}-portfolio`,
  };
  // Optional: raises the rate limit from 60 to 5000 requests/hour.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const res = await fetch(`${API}${path}`, { headers });
  if (!res.ok) throw new Error(`GitHub API ${res.status} for ${path}`);
  return res.json() as Promise<T>;
}

function toLanguages(bytesByName: Record<string, number>): Language[] {
  const total = Object.values(bytesByName).reduce((a, b) => a + b, 0) || 1;
  return Object.entries(bytesByName)
    .sort(([, a], [, b]) => b - a)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: (bytes / total) * 100,
      color: languageColor(name),
    }));
}

function prettify(name: string) {
  return name.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function fallbackProject(name: string, meta?: ProjectMeta): Project {
  const owner = siteConfig.githubUser;
  return {
    name,
    title: meta?.title ?? prettify(name),
    description: meta?.description ?? "",
    url: `https://github.com/${owner}/${name}`,
    homepage: meta?.homepage ?? null,
    stars: 0,
    forks: 0,
    openIssues: 0,
    language: meta?.language ?? "",
    languages: meta?.language
      ? [{ name: meta.language, bytes: 1, percent: 100, color: languageColor(meta.language) }]
      : [],
    tags: meta?.tags ?? [],
    createdAt: null,
    pushedAt: null,
    recentCommits: [],
  };
}

async function fetchProject(name: string): Promise<Project> {
  const owner = siteConfig.githubUser;
  const meta: ProjectMeta | undefined =
    siteConfig.projectMeta[name as keyof typeof siteConfig.projectMeta];

  const [repo, languages, commits] = await Promise.all([
    gh<RepoResponse>(`/repos/${owner}/${name}`),
    gh<Record<string, number>>(`/repos/${owner}/${name}/languages`),
    gh<CommitResponse[]>(`/repos/${owner}/${name}/commits?per_page=5`).catch(() => []),
  ]);

  return {
    name: repo.name,
    title: meta?.title ?? prettify(repo.name),
    description: repo.description || meta?.description || "",
    url: repo.html_url,
    homepage: repo.homepage || meta?.homepage || null,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    openIssues: repo.open_issues_count,
    language: repo.language ?? meta?.language ?? "",
    languages: toLanguages(languages),
    tags: repo.topics?.length ? repo.topics : (meta?.tags ?? []),
    createdAt: repo.created_at,
    pushedAt: repo.pushed_at,
    recentCommits: commits.map((c) => ({
      repo: repo.name,
      sha: c.sha,
      message: c.commit.message.split("\n")[0],
      url: c.html_url,
      date: c.commit.author?.date ?? repo.pushed_at,
    })),
  };
}

async function fetchProfile(): Promise<Profile> {
  const u = await gh<UserResponse>(`/users/${siteConfig.githubUser}`);
  return {
    login: u.login,
    name: u.name ?? siteConfig.name,
    avatarUrl: u.avatar_url,
    url: u.html_url,
    publicRepos: u.public_repos,
    followers: u.followers,
  };
}

// How many of the most recently pushed public repos to read commits from.
const RECENT_REPOS = 5;

/** Your own commits from your most recently pushed public repos, newest first. */
async function fetchLatestPublicCommits(): Promise<Commit[]> {
  const owner = siteConfig.githubUser;
  const repos = await gh<{ name: string }[]>(`/users/${owner}/repos?sort=pushed&per_page=${RECENT_REPOS}`);
  const perRepo = await Promise.all(
    repos.map(async ({ name }) => {
      try {
        const commits = await gh<CommitResponse[]>(`/repos/${owner}/${name}/commits?author=${owner}&per_page=3`);
        return commits.map((c) => ({
          repo: name,
          sha: c.sha,
          message: c.commit.message.split("\n")[0],
          url: c.html_url,
          date: c.commit.author?.date ?? "",
        }));
      } catch {
        // Empty repos return 409; skip them.
        return [];
      }
    }),
  );
  return perRepo.flat();
}

/**
 * Pulls everything the site shows from GitHub in one cached call.
 * Revalidates hourly; if GitHub fails, falls back to `siteConfig.projectMeta`
 * and retries within minutes instead.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  "use cache";
  cacheTag("github");

  const owner = siteConfig.githubUser;
  const [profileResult, ...projectResults] = await Promise.allSettled([
    fetchProfile(),
    ...siteConfig.repos.map(fetchProject),
  ]);

  let live = profileResult.status === "fulfilled";
  const profile: Profile =
    profileResult.status === "fulfilled"
      ? profileResult.value
      : {
          login: owner,
          name: siteConfig.name,
          avatarUrl: `https://github.com/${owner}.png`,
          url: `https://github.com/${owner}`,
          publicRepos: null,
          followers: null,
        };

  const projects = (projectResults as PromiseSettledResult<Project>[]).map((r, i) => {
    if (r.status === "fulfilled") return r.value;
    live = false;
    const name = siteConfig.repos[i];
    return fallbackProject(name, siteConfig.projectMeta[name as keyof typeof siteConfig.projectMeta]);
  });

  // Newest commits across all public repos (falling back to the featured ones), with line stats.
  const allRepoCommits = await fetchLatestPublicCommits().catch(() => null);
  const latest = (allRepoCommits ?? projects.flatMap((p) => p.recentCommits))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const recentCommits = await Promise.all(
    latest.map(async (c) => {
      try {
        const detail = await gh<CommitResponse>(`/repos/${owner}/${c.repo}/commits/${c.sha}`);
        return { ...c, additions: detail.stats?.additions, deletions: detail.stats?.deletions };
      } catch {
        return c;
      }
    }),
  );

  const languageBytes: Record<string, number> = {};
  for (const p of projects) {
    for (const l of p.languages) languageBytes[l.name] = (languageBytes[l.name] ?? 0) + l.bytes;
  }

  if (live) cacheLife("hours");
  else cacheLife("minutes");

  return {
    profile,
    projects,
    recentCommits,
    languages: toLanguages(languageBytes),
    fetchedAt: new Date().toISOString(),
    live,
  };
}
