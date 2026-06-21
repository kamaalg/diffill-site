# CONTENT_TODO — decisions & claims to resolve before go-live

Every placeholder on the marketing site is listed here. Nothing on the site
states an invented number, price, testimonial, or legal/compliance claim — those
are all markers below. Resolve each one, then search the `site/` tree to confirm
no `[[...]]` markers remain:

```bash
grep -rn '\[\[' site/src
```

---

## 1. Metrics / claims — `[[VERIFY: …]]`
These must be backed by evidence (a pilot, a measured baseline) before you state them.

- [ ] **ROI calculator defaults** — `src/components/Roi.astro`
  The pre-filled numbers (25 docs/wk, 22 min by hand, 6 min with diffill, £60/hr)
  are *illustrative examples*, not measured results. Replace with your real
  volumes and a **piloted** "with diffill" time. The calculator itself only does
  arithmetic on whatever a visitor enters, so it makes no claim — but don't
  present the defaults as proven.
- [ ] Any other specific number you add later (time saved, % error reduction,
  document volume, customer count) needs its own evidence.

## 2. Pricing — `[[PRICING_TBD]]`
- [ ] **Pricing tiers** — `src/components/Pricing.astro`
  Set figures for Team (per seat/mo), Scale (per volume), Enterprise (custom),
  and the per-tier volume limits. No payment system is wired up; the tier CTAs
  route to the contact form by design. Wire real checkout only when ready (it is
  out of scope here and an owner action).

## 3. Social proof — `[[PLACEHOLDER_LOGO]]`, `[[PLACEHOLDER_TESTIMONIAL]]`
- [ ] **Customer logos** — `src/components/Hero.astro` (4 slots)
- [ ] **Testimonial** — `src/components/UseCases.astro`
  Only add real, permitted logos/quotes. Remove the strip entirely if you have
  none yet — empty placeholders are better than fake ones, but shipping with the
  markers visible is not.

## 4. Legal / privacy — `[[LEGAL_REVIEW_REQUIRED]]`
Do not assert any of these without counsel review:
- [ ] **Data-handling answer** — `src/components/Faq.astro` ("Where does my data go?")
- [ ] **Enterprise data terms** — `src/components/Pricing.astro`
- [ ] **Legal-review note on generative slots** — `src/components/UseCases.astro`
- [ ] **Terms & Privacy pages** — `src/components/Footer.astro` (2 links, currently dead)
  No GDPR / SOC2 / compliance claim is made anywhere; add one only after it is
  true and reviewed.

## 5. Analytics consent — `[[CONSENT_REQUIRED]]`
- [ ] **Analytics** — `src/components/Waitlist.astro` footnote + `.env` flag
  The site loads **no** analytics or cookies. If you add any, implement a consent
  mechanism first. `PUBLIC_ANALYTICS_ENABLED` is a scaffold flag only — nothing is wired.

---

## Operational wiring (not on-page claims, but required before launch)
- [ ] **Lead capture** — set `PUBLIC_LEAD_CAPTURE_URL` to your provider (Formspree,
  CRM, or your own API). Until then the form saves to `localStorage` / the local
  dev server only. See `README.md` → "Lead capture".
- [ ] **Live demo backend (optional)** — the on-page demo runs fully in-browser.
  To wire a real model, set `PUBLIC_DEMO_BACKEND_URL`; you must stand up and secure
  that backend yourself.
- [ ] **Domain / SITE_URL / BASE_PATH** — set for your chosen host (see README → Deploy).
