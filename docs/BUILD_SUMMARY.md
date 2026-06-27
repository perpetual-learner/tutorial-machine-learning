# FaradayBESS — Build Summary

A summary of what was built for the FaradayBESS website (Phase 1).

---

## Overview

**FaradayBESS** is a turnkey Battery Energy Storage System (BESS) provider for Malaysia's
commercial & industrial (C&I) sector. The site positions the brand around *energy
intelligence* — auditing TNB bills and shaving Maximum Demand (MD) peaks — not just selling
batteries.

This phase delivers a complete, animated **homepage** with a Tesla-inspired aesthetic and a
distinct identity, structured so the remaining pages slot in cleanly later.

| | |
|---|---|
| **Scope** | Homepage (Phase 1) |
| **Stack** | Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · Framer Motion |
| **Visuals** | Pure CSS / SVG / Canvas — no stock photography |
| **Forms** | UI-only (polished success state; no backend) |
| **Build** | Clean production build, fully static (every route prerendered) |
| **Accessibility** | Respects `prefers-reduced-motion`; semantic landmarks; labelled form |

---

## Design Language

Tesla DNA — minimal, dark, confidently engineered — with a brand-specific twist so it never
reads as a clone.

- **Alternating dark/light** full-bleed sections, huge geometric type, generous negative space.
- **"Current" gradient** — the brand's defining shift away from Tesla's flat red:
  `#FF2D55 → #FF2D2D → #FF6B2C` (magenta → red → amber).
- **Electric cyan** `#2FD4FF` as the data / energy-flow accent (charts, field lines).
- **Backgrounds** near-black `#0A0B0D` / surface `#121316`; light sections `#F4F4F6` / white.
- **Type** — `Space Grotesk` for display headlines, `Inter` for body (both via `next/font`).
- **Motion** — staggered hero reveal, scroll-triggered reveals, magnetic CTAs, gradient sheen.

Design tokens live in `tailwind.config.ts` and `app/globals.css`.

---

## Signature Element: the Peak-Shaving Monitor

The hero centerpiece is a **live demand-curve monitor** rendered on `<canvas>`
(`components/hero/PeakShavingChart.tsx`). It literally visualizes the core value prop:

- A scrolling demand profile with sharp, recurring peaks (production start-ups, compressors).
- An **MD target** threshold line; demand above it is **clipped** — the grid draw is capped.
- The **shaved area** (the avoided peak) fills with the brand gradient = battery discharge.
- A dashed faint line shows the *raw* peak that was avoided; the cyan line is the shaved result.
- Falls back to a clean **static frame** under `prefers-reduced-motion`.

The same component is **reused** in the Peak Shaving section as a before/after panel.

---

## Page Structure (12 sections)

| # | Section | Component | Background |
|---|---------|-----------|------------|
| — | Animated hero + live monitor | `hero/Hero.tsx` | Dark |
| 1 | "The future of energy is control" | `sections/OpeningStatement.tsx` | Dark |
| 2 | Your TNB bill — the first clue (checklist) | `sections/BillClue.tsx` | Light |
| 3 | The problem — peak-demand drivers | `sections/Problem.tsx` | Dark |
| 4 | 5-step approach (Audit → Deploy) | `sections/Approach.tsx` | Light |
| 5 | Peak shaving + reused chart | `sections/PeakShaving.tsx` | Dark |
| 6 | Not every facility needs BESS | `sections/NotEveryFacility.tsx` | Light |
| 7 | Personas (SME / facility / sustainability / CFO) | `sections/Personas.tsx` | Dark |
| 8 | Where BESS fits (Solar vs BESS vs Optimization) | `sections/EnergyStrategy.tsx` | Light |
| 9 | Malaysia C&I industries (marquee) | `sections/Industries.tsx` | Dark |
| 10 | Why now — "energy intelligence" | `sections/WhyNow.tsx` | Dark |
| 11 | Final CTA + UI-only lead form | `sections/ContactForm.tsx` | Dark |

All copy comes verbatim from the supplied source, centralized in `lib/copy.ts`.

The **lead form** captures Name, Company, Email, Phone, State, Facility type, Avg monthly
bill, MD charge, bill upload, and Message — with a spring-animated success state on submit.

---

## File Structure

```
app/
  layout.tsx          fonts, metadata, Organization JSON-LD, header/footer
  page.tsx            homepage composition
  globals.css         tokens, keyframes, reduced-motion rules
components/
  hero/               Hero, PeakShavingChart (canvas), FieldLines (svg)
  sections/           one component per homepage section
  layout/             Header (scroll-aware + mobile menu), Footer
  ui/                 Button, Reveal, Magnetic, SectionHeading, Wordmark
lib/copy.ts           single source of marketing copy
tailwind.config.ts    color + font + animation tokens
```

---

## SEO & Accessibility

- Homepage `metadata`: title *FaradayBESS | BESS Malaysia for TNB Maximum Demand & Peak
  Shaving*, full meta description, OpenGraph, Twitter card, `theme-color`.
- **Organization JSON-LD** structured data in the root layout.
- Decorative SVG/Canvas marked `aria-hidden`; form fields have associated `<label>`s.
- `scroll-margin-top` keeps anchor jumps clear of the fixed header.
- Full `prefers-reduced-motion` support (static chart, disabled transitions).

---

## Deployment

- The site is **fully static** and builds cleanly — ideal for any static/Next.js host.
- **Vercel is network-blocked from the build container** (proxy denies `vercel.com`), so
  deployment uses Vercel's **GitHub import** flow instead of CLI.
- The homepage was merged to **`master`** (the default branch) so a Vercel import deploys
  the real site with zero branch configuration; pushes to `master` then auto-redeploy.

---

## Roadmap (next passes)

- **Pages:** About, Solutions, Industries, Contact — drop in as `app/<route>/page.tsx`
  reusing `lib/copy.ts` and the shared components.
- **SEO landing pages:** BESS Malaysia, TNB Maximum Demand, Peak Shaving Malaysia, Energy
  Audit Malaysia, Solar + BESS Malaysia.
- **Functional forms:** wire the lead form to an email/CRM service (e.g. Resend / Formspree).
- **Optional:** interactive MD savings calculator; custom domain (faradaybess.com).
