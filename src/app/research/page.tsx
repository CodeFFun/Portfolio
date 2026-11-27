import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ResearchCard } from "@/components/ResearchCard";

export const metadata: Metadata = {
  title: "Research",
  description: `Research by ${siteConfig.name}.`,
};

export default function ResearchPage() {
  return (
    <div className="page">
      <header className="page__head">
        <p className="prompt">$ ls ~/research</p>
        <h1>Research</h1>
        <p className="muted">AI safety research. Open a paper for the findings, figures and full PDF.</p>
      </header>

      <div className="research-list">
        {siteConfig.research.map((r) => (
          <ResearchCard key={r.slug} item={r} />
        ))}
      </div>
    </div>
  );
}
