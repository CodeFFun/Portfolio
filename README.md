# Sanket Sharma — Portfolio

A terminal-flavoured personal site inspired by [jasoncameron.dev](https://jasoncameron.dev), built with
Next.js 16 (App Router, Cache Components), with color schemes inspired by Neovim themes
(Tokyo Night, Kanagawa, Rosé Pine and Rosé Pine Dawn).

Projects are pulled from GitHub for **only** these repositories:
`simulation_basketball`, `basketball_prediction`, `FormFlow`.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build: `npm run build && npm start`.

## Customise

Everything personal is in [`src/config/site.ts`](src/config/site.ts):

| Field | What it controls |
| --- | --- |
| `repos` | Which GitHub repos are featured (and their order) |
| `projectMeta` | Title, description and tags per repo. Used when the repo has no GitHub description/topics, and as offline fallback |
| `links` | GitHub / LinkedIn / X / email, plus `booking` (Google booking page, see below). Empty strings are hidden |
| `location`, `timezone` | The "Currently based in" card and its live clock |
| `research` | Papers. Each gets a card on the home page and `/research`, plus its own page at `/research/<slug>` (abstract, findings, figures, limitations, PDF download). Put the PDF and figures in `public/papers/` |
| `resume` | Path of the downloadable PDF (`public/resume.pdf`). The Download / View PDF buttons appear when the file exists |
| `about`, `toolbox` | The About page |
| `counterNamespace` | Page-view count in the footer via the public [Abacus](https://github.com/JasonLovesDoggo/abacus) API. Set to `""` to hide it |

The Resume page content lives in [`src/config/resume.ts`](src/config/resume.ts). Update it together with the PDF.

> Tip: adding a description and topics to a repo on GitHub overrides `projectMeta` automatically.

## How the GitHub data works

`src/lib/github.ts` fetches the profile, the three repos, their languages and recent commits in one
`'use cache'` function with `cacheLife('hours')`. Pages are prerendered statically and regenerated in
the background at most once an hour, so visitors never hit GitHub's rate limit. If GitHub is
unreachable the site falls back to `projectMeta` and retries within minutes. The footer status dot
turns yellow while that happens.

Optional: set `GITHUB_TOKEN` (a token with no scopes is enough) in `.env.local` or your host's env vars
to raise the API limit from 60 to 5,000 requests/hour.

## Contact: email and Google Meet

The **Let's Connect** card has two buttons:

- **Send an email** opens a contact form. Messages are emailed to `links.email` with the visitor's address as
  Reply-To. To enable direct sending, set these environment variables (in `.env.local`, or your host's settings):

  ```
  SMTP_USER=you@gmail.com
  SMTP_PASS=your-16-character-app-password
  ```

  For Gmail, create an app password at https://myaccount.google.com/apppasswords (2-Step Verification must be on).
  `SMTP_HOST` / `SMTP_PORT` default to Gmail (`smtp.gmail.com`, `465`). Until these are set, the form falls back
  to opening the visitor's email app with the message pre-filled.

- **Google Meet**: create an appointment schedule in Google Calendar (Create → Appointment schedule, with Google
  Meet as the location), copy its booking-page link into `links.booking`. Visitors then pick a free slot and get
  a Meet link automatically. Until then, the button opens a pre-filled Google Calendar invite to you.

## Structure

```
src/
  app/            layout, home, /about, /resume, /projects, /research (+ /research/[slug]), global styles (color schemes)
  components/     navbar, footer, project + research cards, dashboard cards (theme, clock, commits, GitHub)
  config/site.ts  all personal content
  lib/            GitHub data layer, theme store, hooks, formatting
```

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No configuration needed.
