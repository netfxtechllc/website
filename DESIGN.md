# NetFX Tech — Design Plan

The brief in one line: a skeptical operations manager at a 60-person hydraulics
distributor should land here and think, within 15 seconds, "these people run
serious systems and they're nothing like the last three MSPs that pitched us."

## Concept: the public runbook

The site borrows its visual language from the materials NetFX actually works
in — runbooks, monitoring dashboards, log output, network diagrams — but
presents them with the calm of a well-run NOC, not the noise of a hacker
aesthetic. Pages read like operations documentation that happens to be
beautifully set: numbered sections, mono-face data callouts, status
indicators that mean something.

## 1. Token system

### Color (5 named hex values + 2 functional shades)

| Token        | Hex       | Role |
|--------------|-----------|------|
| `--ink`      | `#15201E` | Text on light, deepest surfaces. A graphite with green in it — never pure black. |
| `--pine`     | `#1E3D38` | Deep petrol. Dark "console" bands, emphasis text, borders on hover. |
| `--paper`    | `#EFF2EE` | Page background. Cool gray-green — institutional paper, not cream. |
| `--mist`     | `#D9E0D9` | Rules, panel borders, secondary surfaces. |
| `--signal`   | `#A8531A` | Accent on light backgrounds (links, markers). Burnt signal amber, AA on paper. |
| `--signal-hi`| `#F2B04A` | Accent on dark backgrounds — amber phosphor, the color of a serious terminal. |
| `--status-ok`| `#2E8C63` | Semantic only: tiny status dots and "operational" markers. Never decorative. |

The dark sections are unmistakably *petrol*, not near-black, and the accent is
amber phosphor, not green — the palette says "control room," and no other MSP
in Orange County is wearing it.

### Type

- **Display — Archivo Variable.** Set tight and heavy for headlines; set
  wide-tracked uppercase at small sizes for labels. Industrial-signage DNA
  (DIN lineage) without the DIN cliché. One family doing two jobs keeps the
  payload small.
- **Body — Public Sans Variable.** The U.S. government's typeface: plain,
  legible, zero fashion. The right voice for copy that promises uptime.
- **Technical — IBM Plex Mono.** Logs, metrics, runbook codes, table data.
  Engineering heritage built in.

Scale: fluid `clamp()` steps from 0.8rem (mono labels) to ~4.5rem (hero),
1.55 body line-height, headlines at 1.05.

### Spacing, radius, borders

- Spacing scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128 px as custom properties.
- **Radius: 2px everywhere.** Almost square. Panels are instruments, not pills.
- Border language: 1.5px solid borders (visible, not hairline) with **corner
  tick marks** on feature panels — drafting-table registration marks. This is
  the recurring graphic signature at the component level.

## 2. Layout concept (one sentence per page)

- **Home** — a monitoring console as a hero, then a numbered runbook of what we run, proof, and one CTA.
- **Services index** — four numbered service "panels" with real scope lists, Odoo first and largest.
- **Odoo ERP** — the spearhead: longest page, covering hosting, customization, migration method, with a migration-weekend timeline as the centerpiece.
- **Managed Infrastructure** — the stack we actually run (Patroni/etcd, HAProxy, Docker, Tailscale, Elastic), drawn as an architecture diagram in type.
- **Automation & AI** — before/after workflow pairs: what a human did, what the pipeline does now.
- **Security & Compliance** — controls listed like a hardening checklist, because it is one.
- **How We Work** — the engagement explained as a four-step onboarding runbook plus a "what's included / what's billable" table nobody else publishes.
- **Case Studies** — three incident-report-style writeups: situation → what we built → measured result.
- **About** — small-team story told straight, no portraits required, Irvine grounding.
- **Contact** — three ways in, a three-field form, and a stated response commitment.

### Homepage ASCII wireframe

```
+--------------------------------------------------------------+
| NETFX TECH          Services  How we work  Results  About    |
|                                          [Book a review]     |
+--------------------------------------------------------------+
| 01/THESIS  .-----------------------------------------------. |
|            | The MSP that runs your ERP and infrastructure | |
|            | like a product, not a ticket queue.           | |
|            | sub: who it's for, in plain words   [CTA] [2] | |
|            '-----------------------------------------------' |
|  +--------------------------------------------------------+  |
|  | ▍SYSTEM CONSOLE  pg-cluster-01  ●  99.99%   [dark band]|  |
|  | uptime sparkline ~~~~/\~~~~~~~~/\~~~~~                 |  |
|  | 02:14:07 patroni: failover completed in 4.2s           |  |
|  | 02:14:11 haproxy: backend pg-replica-2 now primary     |  |
|  +--------------------------------------------------------+  |
| 02/SERVICES   four numbered panels w/ corner ticks           |
|   [Odoo ERP — largest]  [Infrastructure]                     |
|   [Automation & AI]     [Security]                           |
| 03/DIFFERENCE  3 claims, each w/ a concrete receipt          |
| 04/PROOF       case-study excerpts as incident reports       |
| 05/HOW         engagement model condensed, link out          |
| 06/CONTACT     direct email + phone + 20-min review CTA      |
+--------------------------------------------------------------+
| footer: status strip ● all client systems operational        |
| NetFX Tech, LLC · Irvine, CA · privacy · nav                 |
+--------------------------------------------------------------+
```

## 3. Signature element — the console hero

One bold thing, fully spent: the homepage hero is paired with a **live-feeling
monitoring console** — a dark petrol panel containing a real-looking uptime
sparkline (inline SVG), cluster status readouts, and log lines that tick in on
a timer (pure CSS/JS, ~1KB, fully static, disabled under
`prefers-reduced-motion`, content readable with JS off). The log lines are
*true to the work*: Patroni failovers, Odoo cron runs, n8n executions,
certificate renewals. A visitor who runs operations will recognize every line.

The motif echoes quietly elsewhere — mono runbook codes on section headers
(`02 / SERVICES`), a one-line status strip above the footer — and nowhere
else. Everything outside the console is disciplined editorial layout.

## 4. Self-critique against the clichés

- **(a) Cream + serif + terracotta** — no serif anywhere; paper is cool
  gray-green, not warm cream. Risk: the amber accent drifting terracotta on
  light backgrounds. Mitigation applied: amber lives mostly on dark console
  surfaces; on light it is confined to links and small markers, with petrol
  doing the emphasis work.
- **(b) Near-black + acid green** — dark bands are clearly petrol, not black;
  the accent is amber phosphor; green appears only as small semantic status
  dots, never as text or decoration.
- **(c) Hairline-rule broadsheet** — borders are deliberately heavier (1.5px)
  with corner ticks; the grid is asymmetric (mono code column + content), not
  a symmetric newspaper measure.
- **(d) Generic SaaS template** — no gradient blobs, no floating
  big-number/small-label stat cards, no three-icon feature row. Metrics appear
  inside instrument panels with units and context. First draft of the plan
  had a "three differentiators" row that any MSP could run — revised so every
  claim carries a concrete receipt (a named technology, a number, or a named
  failure mode handled).

**Would this design work for any other MSP?** Only one that actually runs
Patroni clusters and Odoo migrations — the hero log lines, the published
inclusion table, and the migration timeline can't be copy-pasted honestly.
That's the test passing.

## Copy voice

Plain claims, named technology, numbers with units. Active voice, sentence
case. Forbidden: leverage, synergy, best-in-class, solutions, trusted partner,
seamless, robust, cutting-edge. Every section answers a buyer question; every
button says what it does.
