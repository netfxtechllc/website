# website

NetFX Tech, LLC Website — static marketing site built with Astro.
Design rationale and token system: see [DESIGN.md](DESIGN.md).

## Stack

- **Astro 5** — static output, zero client framework. The only JavaScript shipped
  is the mobile nav toggle, the hero console animation, and the contact form
  handler (a few KB total).
- **Self-hosted fonts** via Fontsource (Archivo Variable, Public Sans Variable,
  IBM Plex Mono), optional self-hosted Matomo, Google Analytics, and PostHog,
  and no social-media embeds.
- **Cloudflare Pages** — static hosting from `dist/`, with preview deployments,
  immutable asset caching, security headers, and a custom 404 page.

## Develop & build

Node.js 22 is required (the version used by Cloudflare Pages is pinned in
`.node-version`).

```bash
npm install
npm run dev        # dev server at localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
npm run preview:cloudflare  # build and serve with the Pages runtime
npx astro check    # type-check components
```

## Deploy to Cloudflare Pages (recommended)

The site is statically rendered, so it does not need the Astro Cloudflare
adapter or a Pages Function.

### Git integration

1. In Cloudflare, open **Workers & Pages → Create application → Pages → Import
   an existing Git repository**.
2. Select this repository and use:

   | Setting | Value |
   |---|---|
   | Production branch | `main` |
   | Framework preset | `Astro` |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

3. Under **Settings → Environment variables**, add `MATOMO_URL` and
   `MATOMO_SITE_ID` to enable Matomo, `GOOGLE_ANALYTICS_ID` to enable Google
   Analytics, and/or `POSTHOG_KEY` (plus optional `POSTHOG_HOST`) to enable
   PostHog, for both Production and Preview. Leave a tracker’s values unset to
   disable it.
4. Deploy, then add `www.netfxtech.com` under **Custom domains**. The production
   origin in `astro.config.mjs` is already set to this hostname.
5. Redirect `netfxtech.com` to `https://www.netfxtech.com` with a Cloudflare
   Bulk Redirect so the canonical hostname is used consistently.

Every push to `main` will deploy production. Other branches and pull requests
receive preview deployments. `public/_headers` applies the existing security
headers, caches Astro's hashed assets immutably, and prevents the `pages.dev`
hosts from being indexed. Cloudflare Pages automatically serves the generated
top-level `404.html` for missing routes.

### Direct upload with Wrangler

Wrangler is included for local Pages previews and manual deployment. After
authenticating, you can upload to the existing Git-integrated project:

```bash
npx wrangler login
npm run deploy:cloudflare
```

For a manual-only Direct Upload project, run
`npx wrangler pages project create netfxtech --production-branch main` once
before deploying. Do not create a second Direct Upload project for a repository
already connected through Pages Git integration. If an existing project has a
different name, update `name` in `wrangler.jsonc`.

## Legacy self-hosted deployment

The Docker/Nginx deployment remains available as a fallback:

```bash
docker compose up -d --build
```

It serves the site on host port `28080`. Cloudflare Pages is the primary
deployment target.

## Configuration

Everything deploy-specific lives in [src/lib/site.ts](src/lib/site.ts):

- `SITE` — name, contact email, phone, response-time commitment.
- `FORM_ENDPOINT` — where the contact form POSTs
  (`{ name, email, company, message }` as JSON; falls back to a regular form
  POST when JS is off). Instructions for pointing it at an n8n Webhook node are
  in the comment above the constant.

### Google Analytics

Copy `.env.example` to `.env` and set your GA4 measurement ID:

```dotenv
GOOGLE_ANALYTICS_ID=G-ABC123DE45
```

Find the ID in **Google Analytics → Admin → Data streams**. It begins with
`G-`. Tracking is disabled when the variable is empty, and a build fails if it
is not a valid GA4 measurement ID. Google signals and ad-personalization signals
are disabled in the tracker configuration.

Astro reads these values during `npm run build`. For Cloudflare's Git
integration, configure the variables in the Pages dashboard before deploying.
Docker Compose passes the same value from `.env` into the image's build stage,
so rebuild the image after changing it:

```bash
docker compose up -d --build
```

### Matomo analytics

Matomo remains independently configurable. Set both values to enable it:

```dotenv
MATOMO_URL=https://analytics.example.com/
MATOMO_SITE_ID=1
```

`MATOMO_URL` is the base URL of the Matomo installation, not the path to
`matomo.php`. Tracking is disabled when both values are empty. A build fails if
only one value is set or either value is invalid. The tracker respects browser
Do Not Track and disables Matomo cookies.

### PostHog

PostHog is also independently configurable. Set the project API key to enable it:

```dotenv
POSTHOG_KEY=phc_ABC123DE45ABC123DE45ABC123DE45ABC
POSTHOG_HOST=https://us.i.posthog.com
```

Find the key in **PostHog → Settings → Project → Project API key**. It begins
with `phc_` and is a public, client-side key, so it is safe to ship in the built
HTML. Tracking is disabled when `POSTHOG_KEY` is empty, and a build fails if the
key is malformed.

`POSTHOG_HOST` is optional and defaults to `https://us.i.posthog.com`. Set it to
`https://eu.i.posthog.com` for the EU region, or to the base URL of a
self-hosted instance or reverse proxy. Production uses the managed reverse proxy
at `https://assets.netfxtech.com`.

Which products are on is controlled in **PostHog → Settings**, not in this
repository. Autocapture, heatmaps, session replay, web vitals, error tracking,
surveys, and feature flags all read their server-side toggle at runtime, so
turning one on in PostHog takes effect without a rebuild. The component sets
only four things itself:

- `ui_host` — the reverse proxy hides the app origin from the SDK, so replay
  links and the toolbar need it spelled out. Update it if the project region
  changes.
- `defaults` — pins the PostHog behaviour baseline so an SDK upgrade cannot
  silently change what is captured.
- `person_profiles: 'identified_only'` — anonymous pageviews stay anonymous.
- `session_recording` masking — the contact form collects name, email, company,
  and message, so input values are masked and network request/response bodies
  are dropped before a replay is uploaded. Note that the project's own
  "record network payloads" and "console logs" settings are enabled server-side;
  the masking here is what keeps form contents out of replays. Remove it only
  deliberately.

## Writing a blog post

Posts ("field notes") live in [src/content/blog/](src/content/blog/) as Markdown
files. The filename is the URL slug — `restore-drill.md` publishes at
`/blog/restore-drill/`. Add a file, and the index, RSS feed, sitemap, and
previous/next links pick it up on the next build. No other file needs editing.

```markdown
---
title: Nine questions to ask an IT provider before you sign
description: One or two plain sentences. Used as the meta description, the
  lede under the headline, and the summary on the index.
pubDate: 2026-06-16
# updatedDate: 2026-07-02   # optional, shown in the byline and the sitemap
# author: NetFX Tech        # optional, defaults to NetFX Tech
tags: [choosing an msp, contracts]
# draft: true               # visible in `npm run dev`, excluded from builds
---

Body copy in Markdown. `##` headings build the contents panel, which
appears once a post has three or more of them.
```

The frontmatter is schema-checked in [src/content.config.ts](src/content.config.ts),
so a typo or a missing field fails the build with a readable error rather than
publishing a broken page. Tags are displayed only — there are no tag archive
pages.

## Structure

```
src/
  content/blog/               blog posts as Markdown (filename = URL slug)
  content.config.ts           blog frontmatter schema
  layouts/BaseLayout.astro    head/meta/OG/JSON-LD, header+footer shell
  components/
    Header.astro              sticky nav + mobile disclosure
    Footer.astro              status strip, NAP, footer nav
    ConsoleHero.astro         signature element: animated ops console
    PageIntro.astro           subpage hero (runbook code + h1 + lede)
    SectionHead.astro         numbered section headers
    CtaBand.astro             dark CTA band, per-page copy via props
    Faq.astro                 details/summary FAQ + FAQPage schema
    GoogleAnalytics.astro     optional GA4 tag (env-gated)
    Matomo.astro              optional Matomo tracker (env-gated)
    PostHog.astro             optional PostHog snippet (env-gated)
  pages/
    index.astro               home
    services/                 index + helpdesk-support, managed-it,
                              business-systems, security-compliance
    how-we-work.astro         engagement model, scope table, objection FAQ
    case-studies.astro        5 anonymized incident-report-style studies
    blog/                     index + [...slug] post pages + rss.xml
    about.astro  contact.astro  privacy.astro  404.astro
    sitemap.xml.ts            sitemap endpoint (static pages + blog posts)
  styles/global.css           token system + shared component styles
  lib/site.ts                 site constants + FORM_ENDPOINT
  lib/blog.ts                 post querying, dates, reading time
public/_headers               Cloudflare Pages headers and cache policy
wrangler.jsonc                Cloudflare Pages project configuration
docker/nginx.conf             container web server config
Dockerfile, docker-compose.yml
```

## Punch list — remaining items before launch

| Item | Where |
|------|-------|
| **Form endpoint** — point at your backend or n8n webhook | `src/lib/site.ts` |
| **Production domain** — confirm `www.netfxtech.com` | `astro.config.mjs` |
| **Response commitments** — "help desk first reply ≤ 30 min" and "engineer engaged ≤ 15 min for systems-down, 24/7": confirm you'll stand behind these | `src/lib/site.ts`, `how-we-work.astro`, `services/helpdesk-support.astro` |
| **Case studies CS-02/03/05** — school district, dental practice, and property management stories were written to be plausible from your client list; verify details and numbers before launch | `src/pages/case-studies.astro` |
| **Naming the school district** — everything is anonymized; if the district allows being named, CS-02 gets much stronger | `src/pages/case-studies.astro` |
| **Blog statistics** — the voice-cloning post cites FBI IC3 2025 figures ($3B BEC losses, 86% by wire/ACH, 22,000 AI complaints / $893M) and UCL deepfake-detection results (529 listeners, 73% accuracy); confirm each against the primary source, and consider linking them, before this goes out to prospects | `src/content/blog/your-cfos-voice-is-now-an-attack-surface.md` |
| **Favicon** — still the typographic placeholder; can be cut from the logo's "FX" mark | `public/favicon.svg` |
| **Privacy policy** — honest draft, needs counsel review | `src/pages/privacy.astro` |
| **OG image** — pages use `summary` cards without an image; add a branded 1200×630 if you want rich link previews | `src/layouts/BaseLayout.astro` |
