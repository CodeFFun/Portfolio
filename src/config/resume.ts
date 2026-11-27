// Content of the Resume page, taken from public/resume.pdf. Keep the two in step.

export type ResumeEntry = {
  title: string;
  org: string;
  dates: string;
  place: string;
  points?: string[];
};

export type ResumeProject = {
  name: string;
  live: string;
  repo: string;
  stack: string[];
  points: string[];
};

export const resume = {
  experience: [
    {
      title: "Software Developer Intern",
      org: "RealHRsoft",
      dates: "Aug 2024 – Dec 2024",
      place: "Kathmandu",
      points: [
        "Designed and built the RealHRsoft website.",
        "Created video tutorials for the software.",
        "Helped clients solve problems with the software.",
      ],
    },
  ] satisfies ResumeEntry[],

  education: [
    {
      title: "Bachelor's in Computer Science",
      org: "Coventry University",
      dates: "Jun 2023 – May 2026",
      place: "Kathmandu",
    },
  ] satisfies ResumeEntry[],

  projects: [
    {
      name: "Basketball Action Simulator",
      live: "https://www.basketballtactics.live/",
      repo: "https://github.com/CodeFFun/simulation_basketball",
      stack: ["Python", "LSTM", "MDN", "XGBoost", "FastAPI", "Docker", "AWS EC2"],
      points: [
        "Built an end-to-end ML pipeline over 632 NBA games of 25 Hz SportVU player-tracking data, from raw JSON through feature engineering to a deployed REST API across 13 pipeline stages.",
        "Designed an LSTM autoencoder compressing 400-step tracking sequences into 32-dimensional embeddings, clustered with K-means into 6 offensive strategy archetypes.",
        "Converged on a Mixture Density Network for movement generation after diagnosing 8 failure modes, including gradient masking, identity tracking (Hungarian assignment) and mode collapse.",
        "Found a data-segmentation bug where 92% of one strategy cluster was fragmented possessions; a corrective filter left 71,793 verified possessions out of 92,438.",
        "Trained an XGBoost shot-quality model (11 spatial/defensive features) as the expected-value function, and a situation classifier at 99.7% cross-validation accuracy.",
        "Engineered a two-team simulation combining 6 strategy-specific movement models with a defensive-response model and 4 configurable defensive schemes.",
        "Designed an expected-value action planner that weighs shoot / dribble / pass at each step, replacing pure imitation learning with auditable decision logic.",
        "Built a synthetic verification suite to validate each architectural fix (e.g. pass-completion rates to open teammates) before applying it to real data.",
        "Shipped a FastAPI backend and interactive frontend where users set court positions and get animated play recommendations; deployed with Docker on AWS EC2.",
      ],
    },
    {
      name: "NBA Shot Prediction API",
      live: "https://shot.basketballtactics.live/",
      repo: "https://github.com/CodeFFun/basketball_prediction",
      stack: ["Python", "scikit-learn", "XGBoost", "FastAPI", "Docker", "AWS"],
      points: [
        "Built a FastAPI service predicting NBA shot outcomes with 4 models: Logistic Regression, Decision Tree, XGBoost and Histogram Gradient Boosting.",
        "Trained and compared models with scikit-learn and XGBoost, using StandardScaler feature scaling and PCA.",
        "Exposed a /predict endpoint returning make/miss probabilities from all 4 models at once.",
        "Containerized with Docker, pushed to Amazon ECR and deployed on AWS EC2 (t3.micro), managing EC2, ECR, IAM, VPC and security groups entirely via the AWS CLI.",
        "Served a static HTML/CSS/JS frontend straight from FastAPI, with versioned images on ECR for easy redeploys.",
      ],
    },
    {
      name: "FormFlow",
      live: "https://formflow.sanketkoprofile.tech/",
      repo: "https://github.com/CodeFFun/FormFlow",
      stack: ["Next.js 16", "React 19", "TypeScript", "Express 5", "MongoDB", "Redis", "Docker", "GitHub Actions"],
      points: [
        "Built a full-stack SaaS form builder: Next.js 16 / React 19 front end and an Express 5 REST API spanning 8 feature domains (auth, organizations/teams, forms, submissions, sharing, notifications, billing), backed by MongoDB and Redis.",
        "Implemented JWT auth with access/refresh token rotation in httpOnly cookies, bcrypt hashing, email OTP verification (Nodemailer) and end-to-end Zod validation.",
        "Containerized the stack with Docker Compose (app, MongoDB, Redis, Nginx reverse proxy), serving frontend and API from one origin to remove CORS and simplify cookie auth.",
        "Shipped CI/CD with GitHub Actions: type-checks and builds on every PR, images published to GHCR, and zero-touch deploys to AWS EC2 over SSH on merge to main.",
        "Hardened production on EC2 with security-group lockdown, persistent volumes, health checks and environment-driven config for reproducible, self-healing deploys.",
      ],
    },
  ] satisfies ResumeProject[],

  certifications: [
    {
      issuer: "Institute of Analytics",
      items: [
        { name: "Probability and Statistics", year: "2026" },
        { name: "Machine Learning in Python", year: "2026" },
        { name: "Deep Learning in Python", year: "2026" },
        { name: "Python Introduction", year: "2025" },
        { name: "Data Analysis and Visualisation", year: "2025" },
        { name: "Data Cleaning", year: "2025" },
        { name: "The Command Line", year: "2025" },
        { name: "Working with Data Sources Using SQL", year: "2025" },
        { name: "APIs and Web Scraping in Python", year: "2025" },
      ],
    },
    {
      issuer: "Broadway Infosys",
      items: [{ name: "DevOps", year: "2026" }],
    },
  ],

  // `advanced` marks skills listed as advanced on the resume.
  skills: [
    { group: "Languages", items: ["Python", "JavaScript", "HTML", "CSS", "Bash", "R"] },
    { group: "Web", items: ["React", "Next.js"] },
    { group: "Data & ML", items: ["NumPy", "pandas", "Matplotlib", "Seaborn", "scikit-learn", "TensorFlow"] },
    { group: "Databases", items: ["MySQL", "MongoDB"] },
    { group: "Tools", items: ["Linux", "Git", "Docker", "MS Office"] },
  ],
  advanced: ["Python", "React", "Next.js", "MS Office"],

  languages: [
    { name: "Nepali", level: "Full professional" },
    { name: "English", level: "Full professional" },
  ],
};
