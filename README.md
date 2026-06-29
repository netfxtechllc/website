# website

NetFX Tech, LLC Website — static marketing site built with Astro.
Design rationale and token system: see [DESIGN.md](DESIGN.md).

## Stack

- **Astro 5** — static output, zero client framework. The only JavaScript shipped
  is the mobile nav toggle, the hero console animation, and the contact form
  handler (a few KB total).
- **Self-hosted fonts** via Fontsource (Archivo Variable, Public Sans Variable,
  IBM Plex Mono), optional self-hosted Matomo analytics, and no third-party
  embeds.
- **Docker** — multi-stage build (Node → Nginx) for self-hosted deployment.

## Develop & build

```bash
npm install
npm run dev        # dev server at localhost:4321
npm run build      # static output in dist/
npm run preview    # serve dist/ locally
npx astro check    # type-check components
```

## Deploy with Docker (recommended)

```bash
docker compose up -d --build
```

Serves on host port **8080** (change the mapping in `docker-compose.yml` to fit
your HAProxy/Nginx edge). The image builds the site from source and serves
`dist/` with Nginx: gzip on, immutable cache headers for hashed assets,
`404.html` wired up as the error page, and a container healthcheck included.
Nginx config lives in [docker/nginx.conf](docker/nginx.conf).

## Deploy as plain files

`dist/` is plain static files — drop it behind any web server.

1. Set the production origin in `astro.config.mjs` (`site:`) — it drives
   canonical URLs, OG tags, sitemap, and JSON-LD.
2. `npm run build`
3. Sync `dist/` to your web root and serve `404.html` for missing routes
   (Nginx: `error_page 404 /404.html;`).

## Configuration

Everything deploy-specific lives in [src/lib/site.ts](src/lib/site.ts):

- `SITE` — name, contact email, phone, response-time commitment.
- `FORM_ENDPOINT` — where the contact form POSTs
  (`{ name, email, company, message }` as JSON; falls back to a regular form
  POST when JS is off). Instructions for pointing it at an n8n Webhook node are
  in the comment above the constant.

### Matomo analytics

Copy `.env.example` to `.env` and set both values:

```dotenv
MATOMO_URL=https://analytics.example.com/
MATOMO_SITE_ID=1
```

`MATOMO_URL` is the base URL of the Matomo installation, not the path to
`matomo.php`. Tracking is disabled when both values are empty. A build fails if
only one value is set or either value is invalid. The tracker respects browser
Do Not Track and disables Matomo cookies.

Astro reads these values during `npm run build`. Docker Compose passes the same
values from `.env` into the image's build stage, so rebuild the image after
changing them:

```bash
docker compose up -d --build
```

## Structure

```
src/
  layouts/BaseLayout.astro    head/meta/OG/JSON-LD, header+footer shell
  components/
    Header.astro              sticky nav + mobile disclosure
    Footer.astro              status strip, NAP, footer nav
    ConsoleHero.astro         signature element: animated ops console
    PageIntro.astro           subpage hero (runbook code + h1 + lede)
    SectionHead.astro         numbered section headers
    CtaBand.astro             dark CTA band, per-page copy via props
    Faq.astro                 details/summary FAQ + FAQPage schema
  pages/
    index.astro               home
    services/                 index + helpdesk-support, managed-it,
                              business-systems, security-compliance
    how-we-work.astro         engagement model, scope table, objection FAQ
    case-studies.astro        5 anonymized incident-report-style studies
    about.astro  contact.astro  privacy.astro  404.astro
    sitemap.xml.ts            static sitemap endpoint
  styles/global.css           token system + shared component styles
  lib/site.ts                 site constants + FORM_ENDPOINT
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
| **Favicon** — still the typographic placeholder; can be cut from the logo's "FX" mark | `public/favicon.svg` |
| **Privacy policy** — honest draft, needs counsel review | `src/pages/privacy.astro` |
| **OG image** — pages use `summary` cards without an image; add a branded 1200×630 if you want rich link previews | `src/layouts/BaseLayout.astro` |
