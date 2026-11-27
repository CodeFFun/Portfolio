import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";

const ITEMS = [
  { key: "github", label: "GitHub", Icon: GithubIcon, href: siteConfig.links.github },
  { key: "linkedin", label: "LinkedIn", Icon: LinkedinIcon, href: siteConfig.links.linkedin },
  { key: "x", label: "X", Icon: XIcon, href: siteConfig.links.x },
  {
    key: "email",
    label: "Email",
    Icon: Mail,
    href: siteConfig.links.email && `mailto:${siteConfig.links.email}`,
  },
].filter((i) => i.href);

/** Text links with icons (hero) or icon-only buttons (footer). */
export function SocialLinks({ iconOnly = false }: { iconOnly?: boolean }) {
  return (
    <ul className={iconOnly ? "social social--icons" : "social"}>
      {ITEMS.map(({ key, label, Icon, href }) => (
        <li key={key}>
          <a href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
            <Icon size={iconOnly ? 18 : 14} />
            {!iconOnly && label !== "X" && <span>{label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
