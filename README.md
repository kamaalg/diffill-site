# diffill — marketing site

The buyer-facing marketing site for `diffill`, centered on the **legal-ops /
contract drafting** beachhead. Built with **Astro + Tailwind v4**, static-exported,
deployable to any static host. The on-page demo runs entirely in the browser — no
backend, no GPU.

> Before launch, work through [`CONTENT_TODO.md`](CONTENT_TODO.md). Every price,
> metric, testimonial, logo and legal statement on the site is a clearly-marked
> placeholder until you fill it in.

## Local development

```bash
npm install
npm run dev        # http://localhost:4321
```

Build the static site:

```bash
npm run build      # outputs to dist/
npm run preview    # serve the built site locally
```

## Lead capture

The waitlist form posts to `PUBLIC_LEAD_CAPTURE_URL`. With **no** account or key set
up, it still works:

- **Unset (default):** the form saves submissions to `localStorage` and logs them
  to the console — fine for local dev and demos.
- **Bundled local file endpoint:** run `npm run leads` (writes to
  `leads.local.json`) and set `PUBLIC_LEAD_CAPTURE_URL=http://localhost:8788/lead`.
- **Production:** swap in your own provider — e.g. a Formspree form URL, your CRM,
  or an API route. Just set `PUBLIC_LEAD_CAPTURE_URL` to it.

No CRM, email provider, or analytics is integrated, and **no tracking cookies are
set**. If you add analytics, add a consent mechanism first (see `[[CONSENT_REQUIRED]]`
in `CONTENT_TODO.md`).

## The demo

The "30-second demo" section is a self-contained, in-browser scripted reveal using
deterministic sample values (no upload, no model call), so it never breaks on the
landing page. To wire a **real** backend later (Option B), set
`PUBLIC_DEMO_BACKEND_URL` to a `diffill` server running the DiffusionGemma endpoint
— you must stand up and secure that yourself. The integration point is the
`data-demo-backend` attribute in `src/components/Demo.astro`.

## Configuration

Copy `.env.example` to `.env` and edit. All values are off/placeholder by default;
the site builds and runs with none of them set. Public vars are prefixed `PUBLIC_`
so they're available in the browser.

| Var | Purpose | Default |
|---|---|---|
| `PUBLIC_LEAD_CAPTURE_URL` | where the form POSTs | unset → local fallback |
| `PUBLIC_DEMO_BACKEND_URL` | real demo backend (Option B) | unset → in-browser demo |
| `PUBLIC_ANALYTICS_ENABLED` | analytics scaffold flag (not wired) | `false` |
| `SITE_URL` / `BASE_PATH` | host URL / sub-path for builds | root domain |

## Deploy (owner action)

The output is plain static files (`dist/`), so any static host works. Two common
paths:

**GitHub Pages** — a workflow is included at
`.github/workflows/deploy-site.yml` (repo root). It builds with the correct
`BASE_PATH` for a project page and publishes to Pages. Enable Pages → "GitHub
Actions" in the repo settings, then push to `main`.

**Vercel / Netlify / Cloudflare Pages** — point the project at this repo, build command `npm run build`, output directory `dist`. Set a custom
domain there and leave `BASE_PATH` unset (root deploy).

## Structure

```
site/
  src/
    layouts/Base.astro
    components/        Nav, Hero, Demo, HowItWorks, WhyNotTemplate,
                       UseCases, Roi, Pricing, Faq, Waitlist, Footer
    pages/index.astro
    styles/global.css  Tailwind v4 + the design tokens
  scripts/lead-dev-server.mjs   optional local lead endpoint
  public/favicon.svg
  CONTENT_TODO.md      every placeholder to resolve before launch
```
