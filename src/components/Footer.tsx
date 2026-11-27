import { GitCommitHorizontal } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getPortfolioData } from "@/lib/github";
import { FooterLive } from "./FooterLive";
import { SocialLinks } from "./SocialLinks";

const syncFmt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
  timeZoneName: "short",
});

export async function Footer() {
  const { live, fetchedAt, recentCommits } = await getPortfolioData();
  const head = recentCommits[0];

  return (
    <footer className="footer container">
      <div className="footer__box">
        <div className="footer__row">
          <span>
            © {fetchedAt.slice(0, 4)} {siteConfig.name}
          </span>
          <span className="footer__right">
            <FooterLive />
            {head && (
              <>
                <span className="footer__sep" aria-hidden>·</span>
                <a className="footer__stat" href={head.url} target="_blank" rel="noreferrer" title={`Latest commit in ${head.repo}`}>
                  <GitCommitHorizontal size={13} aria-hidden /> {head.sha.slice(0, 7)}
                </a>
              </>
            )}
          </span>
        </div>
        <div className="footer__row">
          <span className="status" title={`GitHub data synced ${syncFmt.format(new Date(fetchedAt))}`}>
            <span className={live ? "status__dot" : "status__dot status__dot--warn"} aria-hidden />
            {live ? "GitHub sync nominal" : "GitHub unreachable, showing cached info"}
          </span>
          <SocialLinks iconOnly />
        </div>
      </div>
    </footer>
  );
}
