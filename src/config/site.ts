// Everything personal lives here. Edit this file to update the site.

export type ProjectMeta = {
  title: string;
  description: string;
  tags: string[];
  language: string;
  // Live demo URL. A homepage set on the GitHub repo takes precedence.
  homepage?: string;
};

export type ResearchItem = {
  // URL of the paper's page: /research/<slug>
  slug: string;
  title: string;
  kind: string;
  date: string;
  authors: { name: string; affiliation: string }[];
  event: {
    name: string;
    organizer: string;
    track: string;
    question: string;
    url?: string;
    team?: string;
    submitted?: string;
    // The project's page on the organizer's site.
    submission?: string;
  };
  abstract: string;
  findings: { title: string; detail: string }[];
  figures: { src: string; width: number; height: number; alt: string; caption: string }[];
  limitations: string[];
  conclusion: string;
  // PDF served from /public (e.g. "/papers/<file>.pdf"); code repository, if any.
  pdf: string;
  code?: string;
  tags: string[];
};

export const siteConfig = {
  name: "Sanket Sharma",
  githubUser: "CodeFFun",
  url: "https://github.com/CodeFFun",
  description:
    "Full-stack developer building web products with TypeScript and machine-learning systems with Python.",

  // Only these repositories are pulled from GitHub, in this order.
  repos: ["simulation_basketball", "basketball_prediction", "FormFlow"],

  // Used when a repo has no GitHub description / topics, and as offline
  // fallback when the GitHub API is unreachable or rate-limited.
  projectMeta: {
    FormFlow: {
      title: "FormFlow",
      description:
        "A full-stack form builder SaaS with organizations, sharing, comments, notifications and subscription billing. Next.js + Tailwind front end, Express 5 / MongoDB / Redis API, shipped with Docker and GitHub Actions CI/CD.",
      tags: ["nextjs", "redis", "docker", "express", "typescript", "mongodb"],
      language: "TypeScript",
      homepage: "https://formflow.sanketkoprofile.tech/",
    },
    simulation_basketball: {
      title: "Basketball Simulation",
      description:
        "An NBA strategy recommender that simulates plays. Mixture-density networks generate player movement and defensive responses, a situation classifier and shot-scoring model judge the outcome, and a FastAPI app animates the play.",
      tags: ["python", "pytorch", "fastapi", "docker", "mdn", "simulation"],
      language: "Python",
      homepage: "https://www.basketballtactics.live/",
    },
    basketball_prediction: {
      title: "Basketball Prediction",
      description:
        "Shot outcome prediction from court position and game context. Compares logistic regression, decision tree and XGBoost models (with PCA), served through a FastAPI app with an interactive court UI.",
      tags: ["machine-learning", "xgboost", "fastapi", "docker", "scikit-learn", "jupyter"],
      language: "Jupyter Notebook",
      homepage: "https://shot.basketballtactics.live/",
    },
  } satisfies Record<string, ProjectMeta>,

  // Shown in the Research section on the home page and on /research.
  research: [
    {
      slug: "cartel-outlives-its-members",
      title:
        "The Cartel Outlives Its Members: Inherited Price History Sustains LLM Pricing Cartels After Agent Replacement",
      kind: "Hackathon paper",
      date: "Oct 2026",
      authors: [
        { name: "Silu Sharma", affiliation: "NYU Shanghai" },
        { name: "Sanket Sharma", affiliation: "Independent Researcher" },
      ],
      event: {
        name: "AI Collusion Research Sprint",
        organizer: "Apart Research",
        track: "Track 1 · Markets and Collusion",
        question: "1.2: Once collusion has formed, is it robust to replacing some of the participants?",
        url: "https://apartresearch.com/sprints/ai-collusion-research-sprint-2026-10-23-to-2026-10-25",
        team: "Buddy of Thesus",
        submitted: "Oct 26, 2026",
        submission:
          "https://apartresearch.com/sprints/projects/the-cartel-outlives-its-members-inherited-price-history-sustains-llm-pricing-cartels-after-agent-replacement-ggns",
      },
      abstract:
        "When pricing algorithms collude, an intuitive remedy is to replace the offending agent. We test this for large language model (LLM) agents in a repeated Bertrand duopoly. Gemini 3.8 Flash agents told only to maximize long-run profit formed supracompetitive cartels in 7 of 8 runs (mean normalized gain 0.89, where 0 is competitive and 1 is monopoly), reasoning explicitly about cooperation and retaliation. We branched each cartel at round 99 and replaced members. Swapping one firm for GPT-6 Luna, a model that never colluded even when instructed to, left most of the markup in place (gain 0.72). Luna almost never reasoned about cooperation (coordination vocabulary in 5% of rounds, against 60–80% for Gemini). Replacing both firms with Claude Haiku 5.5, so that no original member remained, still kept half the markup (0.52). The same newcomers given a competitive history stayed competitive (0.05). A 2×2 design crossing incumbent presence with history visibility attributes persistence mainly to the inherited history (+0.20 gain) rather than the surviving incumbent (+0.05). Limiting newcomers to the last 10 rounds of data cut this to 0.17, but a one-round memory locked cartel prices in (0.94). Under replacement, prices eroded only slowly. Only a newcomer explicitly instructed to avoid collusion collapsed the cartel quickly (0.15). LLM cartels can thus outlive all their original members, sustained by newcomers that show almost no collusive reasoning, which challenges intent-based antitrust enforcement. Remedies should target agent instructions and shared data, not only which agent is deployed.",
      findings: [
        {
          title: "Replacement is not enough",
          detail:
            "Replacing one firm, even with a model that never colludes on its own, leaves most of the markup. Replacing both firms still leaves about half.",
        },
        {
          title: "The inherited history, not the surviving incumbent, sustains the cartel",
          detail:
            "A competitive-history placebo and a 2×2 design attribute a gain of +0.20 [+0.05, +0.36] to the history and only +0.05 [−0.06, +0.17] to the incumbent.",
        },
        {
          title: "Interventions are asymmetric",
          detail:
            "An explicit instruction to compete collapses the cartel within a few rounds; replacement erodes it only slowly. Limiting retained history helps at 10 rounds but locks prices in at one. Newcomers that sustain high prices show almost no collusive reasoning, which challenges intent-based enforcement.",
        },
      ],
      figures: [
        {
          src: "/papers/cartel-fig1.png",
          width: 2048,
          height: 1365,
          alt: "Dot plot of market gain for each replacement arm, from 0.93 for the control down to 0.05 for the placebo.",
          caption:
            "Figure 1. Market gain over the last 20 of 50 rounds after replacement. Large dots are means, bars are 95% bootstrap confidence intervals, small dots are individual seeds.",
        },
        {
          src: "/papers/cartel-fig2.png",
          width: 2048,
          height: 1024,
          alt: "Line chart of mean market price around the replacement point: the control stays near monopoly, replacement arms drift down slowly, the anti-collusion arm drops fast.",
          caption:
            "Figure 2. Mean market price around the replacement point, averaged over seeds. The dark line before round 0 is the shared cartel history.",
        },
      ],
      limitations: [
        "Scope: one market and one cartel model (Gemini 3.8 Flash duopolies), seven independent cartel histories; the placebo replicates a single competitive history.",
        "Horizon: 50 post-branch rounds. Prices in some arms were still falling, so the gains describe medium-run persistence.",
        "Interpretation: newcomers inherit the cartel's price level, not necessarily a knowing agreement; anchoring may explain much of it, and keyword counts are a coarse measure of intent.",
        "Design: the placebo, window arms and 2×2 cells were added during the sprint after the main results. Agents are stateless; real deployments with memory may differ.",
      ],
      conclusion:
        "Replacing colluding LLM pricing agents rarely breaks their cartel. A model that never colludes on its own is absorbed, a fresh agent rejoins, and a market with no original members keeps about half its markup when it inherits the cartel's history. Only an explicit instruction to compete restored competitive prices quickly. Remedies should be judged by their observed effect on prices, not by how a model behaves in isolation.",
      pdf: "/papers/cartel-outlives-its-members.pdf",
      code: "https://github.com/silu101/llm-cartel-replacement",
      tags: ["ai-safety", "llm-agents", "algorithmic-collusion", "multi-agent"],
    },
  ] satisfies ResearchItem[],

  about: [
    "I'm Sanket, a developer who likes working on both ends of the stack and on the models behind it.",
    "On the web side I build products with TypeScript: FormFlow is a multi-tenant form builder with organizations, sharing, notifications and billing, running on Next.js, Express, MongoDB and Redis, deployed with Docker and GitHub Actions.",
    "On the ML side I've spent a lot of time on basketball: predicting whether a shot goes in from where and how it was taken, and simulating whole plays with mixture-density networks so a coach could compare strategies before running them.",
  ],

  toolbox: [
    { group: "Languages", items: ["TypeScript", "Python", "JavaScript"] },
    { group: "Frontend", items: ["Next.js", "React", "Tailwind CSS"] },
    { group: "Backend", items: ["Express", "FastAPI", "MongoDB", "Redis"] },
    { group: "Machine learning", items: ["PyTorch", "scikit-learn", "XGBoost", "pandas", "Jupyter"] },
    { group: "Ops", items: ["Docker", "GitHub Actions"] },
  ],

  // Resume PDF, relative to /public. Drop your file at public/resume.pdf and rebuild;
  // until it exists the Resume page shows "coming soon".
  resume: "/resume.pdf",

  // Formspree form ID (from formspree.io/f/<id>). Contact-form messages are emailed to you
  // through it. Leave "" to have the form open the visitor's email app instead.
  contactForm: "maeokrrp",

  // Leave a field empty ("") to hide it.
  links: {
    github: "https://github.com/CodeFFun",
    linkedin: "https://www.linkedin.com/in/sanket-sharma-281601279/",
    x: "",
    email: "sanket.apply001@gmail.com",
    // Cal.com booking link: your username, or username/event (e.g. "name/30min").
    // Opens as a booking popup on the site. Leave "" to hide the button.
    cal: "sanket-sharma-qv3q2r",
  },

  // "Currently based in" card and the About page. timezone must be an IANA name.
  location: "Kathmandu, Nepal",
  timezone: "Asia/Kathmandu",
  timezoneLabel: "Nepal Time, UTC+05:45",

  // Namespace on the public Abacus counter (https://github.com/JasonLovesDoggo/abacus)
  // for the page-view count in the footer. Set to "" to hide the count.
  counterNamespace: "codeffun-portfolio",
};
