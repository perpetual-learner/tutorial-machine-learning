# FaradayBESS

Marketing website for **FaradayBESS** — a turnkey Battery Energy Storage System (BESS)
provider for Malaysia's commercial & industrial (C&I) sector. The brand helps businesses
audit energy usage, control TNB Maximum Demand charges, and deploy BESS where it creates
measurable savings.

The design language takes cues from Tesla's digital presence — minimal, dark, confidently
engineered — with a distinct identity built around *energy intelligence*. The signature
hero visual is a live "peak shaving" demand monitor: a scrolling demand curve whose costly
peaks are visibly clipped by the battery.

## Stack

- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS 3** — design tokens in `tailwind.config.ts`
- **Framer Motion** — staggered hero, scroll reveals, magnetic CTAs
- Pure CSS / SVG / Canvas visuals (no stock photography)
- Respects `prefers-reduced-motion` throughout

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Structure

```
app/
  layout.tsx          fonts, metadata, JSON-LD, header/footer
  page.tsx            homepage composition
  globals.css         tokens, keyframes, reduced-motion rules
components/
  hero/               Hero, PeakShavingChart (canvas), FieldLines (svg)
  sections/           one component per homepage section
  layout/             Header, Footer
  ui/                 Button, Reveal, Magnetic, SectionHeading, Wordmark
lib/copy.ts           single source of marketing copy
```

## Roadmap

Phase 1 ships the homepage. The About / Solutions / Industries / Contact pages and SEO
landing pages slot in as `app/<route>/page.tsx`, reusing `lib/copy.ts` and the shared
components.
