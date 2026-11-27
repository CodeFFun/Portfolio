import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SocialLinks } from "@/components/SocialLinks";
import { getPortfolioData } from "@/lib/github";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name}.`,
};

export default async function AboutPage() {
  const { profile } = await getPortfolioData();

  return (
    <div className="page">
      <header className="page__head about__head">
        <Image src={profile.avatarUrl} alt={siteConfig.name} width={88} height={88} className="about__avatar" priority />
        <div>
          <p className="prompt">$ whoami</p>
          <h1>{siteConfig.name}</h1>
          <SocialLinks />
        </div>
      </header>

      <div className="prose">
        {siteConfig.about.map((para) => (
          <p key={para}>{para}</p>
        ))}
        <p>
          I&apos;m currently based in <strong className="hl">{siteConfig.location}</strong> (
          {siteConfig.timezoneLabel}).
        </p>
      </div>

      <section className="section" aria-labelledby="toolbox-title">
        <h2 id="toolbox-title" className="section__title">Toolbox</h2>
        <dl className="toolbox">
          {siteConfig.toolbox.map((t) => (
            <div key={t.group} className="card toolbox__group">
              <dt>{t.group}</dt>
              <dd>
                {t.items.map((i) => (
                  <span key={i} className="chip">{i}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <Link href="/projects" className="link">
        See what I&apos;ve built <ArrowRight size={14} aria-hidden />
      </Link>
    </div>
  );
}
