"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { GithubIcon } from "./BrandIcons";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/research", label: "Research" },
];

export function Navbar() {
  const pathname = usePathname();
  const segment = pathname.split("/").filter(Boolean)[0] ?? "";

  return (
    <header className="nav">
      <div className="nav__inner container">
        <Link href="/" className="nav__logo" aria-label="Home">
          ~/<span className="nav__segment">{segment}</span>
          <span className="nav__cursor" aria-hidden />
        </Link>
        <nav aria-label="Main">
          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon size={16} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
