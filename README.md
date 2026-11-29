# Sanket Sharma

**AI/ML Engineer · Aspiring AI Safety Researcher · Full-Stack Developer**
📍 Kathmandu, Nepal

I build machine-learning systems and full-stack products, and I'm getting into AI safety research, with two
papers from Apart Research hackathons on AI agents that collude. Lately I've
been training neural networks that simulate and predict basketball, and building FormFlow, a form builder SaaS
with teams and billing.

[GitHub](https://github.com/CodeFFun) · [LinkedIn](https://www.linkedin.com/in/sanket-sharma-281601279/) ·
[Book a call](https://cal.com/sanket-sharma-qv3q2r) · [Email](mailto:sanket.apply001@gmail.com)

---

## Featured projects

### 🏀 Basketball Action Simulator · [live](https://www.basketballtactics.live/) · [code](https://github.com/CodeFFun/simulation_basketball)

An NBA strategy recommender that simulates whole plays. Built on 632 games of 25 Hz SportVU player-tracking
data: an LSTM autoencoder clusters possessions into 6 offensive strategies, mixture-density networks generate
player movement and defensive responses, and an expected-value planner chooses to shoot, dribble or pass at each
step. Served through FastAPI with animated play recommendations, deployed with Docker on AWS EC2.

`Python` `PyTorch` `XGBoost` `FastAPI` `Docker` `AWS`

### 🎯 NBA Shot Prediction API · [live](https://shot.basketballtactics.live/) · [code](https://github.com/CodeFFun/basketball_prediction)

Predicts whether a shot goes in from court position and game context. Compares logistic regression, decision
tree, XGBoost and histogram gradient boosting, returning all four models' probabilities from one `/predict`
endpoint, with an interactive court UI. Containerized, pushed to Amazon ECR and deployed on EC2.

`Python` `scikit-learn` `XGBoost` `FastAPI` `Docker` `AWS`

### 📝 FormFlow · [live](https://formflow.sanketkoprofile.tech/) · [code](https://github.com/CodeFFun/FormFlow)

A full-stack form builder SaaS with organizations and teams, sharing, submissions, notifications and billing.
Next.js 16 and React 19 on the front end, an Express 5 API backed by MongoDB and Redis, JWT auth with refresh-token
rotation, and a CI/CD pipeline that builds Docker images and deploys to AWS EC2 on every merge.

`TypeScript` `Next.js` `Express` `MongoDB` `Redis` `Docker` `GitHub Actions`

---

## Research

### When Colluders Stop Hiding: Monitors for File-Coordinating Agent Swarms Must Check Outcomes, Not Behavior

*Silu Sharma, Sanket Sharma* · Apart Research, Swarm Alignment Hackathon · Nov 2026 · hackathon paper, not peer-reviewed

AI agents sharing a workspace can coordinate through files alone. In a sandbox where four agents secretly
assemble a split deploy token, monitors that track information flow flagged honest teams more than colluding
ones, and monitors that look for concealment caught naive colluders but failed once attackers learned to stop
hiding: 10 of 10 final-round attacks went undetected. Oversight of agent swarms has to check outcomes against
policy, not agent behavior.

[Read the paper (PDF)](public/papers/colluders-stop-hiding.pdf) · [Code & data](https://github.com/silu101/swarm-dead-drops)

### [The Cartel Outlives Its Members: Inherited Price History Sustains LLM Pricing Cartels After Agent Replacement](https://apartresearch.com/sprints/projects/the-cartel-outlives-its-members-inherited-price-history-sustains-llm-pricing-cartels-after-agent-replacement-ggns)

*Silu Sharma, Sanket Sharma* · Apart Research, AI Collusion Research Sprint · Oct 2026 · hackathon paper, not peer-reviewed

When LLM pricing agents form a cartel, does replacing them break it? Mostly not. Swapping one firm for a model
that never colludes on its own kept most of the markup, and replacing both firms still kept about half. The
inherited price history, not the surviving agent, sustains the cartel, and only an explicit instruction to
compete collapses it quickly.

[Read the paper (PDF)](public/papers/cartel-outlives-its-members.pdf) · [Code & data](https://github.com/silu101/llm-cartel-replacement)

---

## Experience & education

- **Software Developer Intern**, RealHRsoft · Kathmandu · Aug 2024 – Dec 2024
- **BSc Computer Science**, Coventry University · Kathmandu · 2023 – 2026

## Toolbox

**Languages** Python, TypeScript, JavaScript · **Web** Next.js, React, Express, FastAPI ·
**Data & ML** PyTorch, scikit-learn, XGBoost, TensorFlow, pandas · **Data stores** MongoDB, Redis, MySQL ·
**Ops** Docker, GitHub Actions, AWS

📄 [Resume (PDF)](public/resume.pdf)

---

<sub>This repository is the source of my portfolio site, built with Next.js. Project cards pull live data from GitHub.</sub>
