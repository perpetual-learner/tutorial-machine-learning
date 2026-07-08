# FaradayBESS — Design Plan (v2, decisions locked)

> Sign-offs received: **Q1 = A "Molten"** (#FF4D00 dark / #B93A00 light),
> **Q2 = Living Battery Stack**, **Q3 = calculator built fresh to spec**,
> **Q4 = removal list confirmed**. Tokens below are live in
> `tailwind.config.ts` + `app/globals.css`; this file remains the
> source of truth for future sessions.

Source of truth for tokens, type, spacing, motion, and the signature-moment budget.
No page code gets written until the open questions at the bottom are signed off.
Once approved, the token values here are mirrored into `tailwind.config.ts` / CSS
custom properties and referenced everywhere by name — never re-hardcoded.

**Positioning test every choice must pass:** does this make a risk-averse factory
owner in Malaysia believe FaradayBESS is a well-capitalized, technically serious
company — not a two-person shop?

---

## 1. Repo audit summary (what exists today)

- Next.js 15 App Router + TS + Tailwind 3, single route (`app/page.tsx` homepage only).
- One prior homepage build (commit `fc3c2a3`): framer-motion (stale package name),
  Space Grotesk display type, **red** accent `#FF2D2D` plus a cyan `#2FD4FF` and a
  red→orange gradient — i.e. three accents and a gradient wash, all of which violate
  the one-accent rule and get replaced.
- No Services / About / Blog / Contact / Careers routes yet.
- **No TNB calculator exists in this repo** despite the brief describing one as
  already built. Flagged as open question Q3 below.
- No R3F, no GSAP, no 3D assets.
- Existing `lib/copy.ts` diverges from the SEO doc (different H1, different section
  set, taglines like "Data first. Engineering second. Capex last." that aren't in
  the source doc). Copy will be rebuilt from the SEO doc per §6 of the brief.

## 2. Reference grounding (§5) — honest status

The sandbox network policy denies outbound requests to `shadergradient.co`,
`designspells.com`, and `figcomponents.com` (CONNECT 403 at the gateway), and no
Mobbin MCP is connected. I could not pull fresh extracts. What follows is designed
from documented knowledge of those references, stated so it can be challenged:

- **ShaderGradient** ships as `@shadergradient/react` (`ShaderGradientCanvas` +
  `ShaderGradient` with URL-serializable props: `type` (plane/waterPlane/sphere),
  two/three `color` stops, `grain`, `uSpeed`, `uStrength`, camera distance/angle).
  Planned use: a *near-monochrome* ambient layer behind the hero — carbon-to-graphite
  drift with `grain: 'on'`, speed ≤ 0.2, **no accent color in the gradient** (accent
  stays reserved). If the package fights us, fallback is a hand-rolled ~60-line
  fragment shader — same restraint.
- **Design-spells caliber** for micro-interactions means: state changes that model a
  physical mechanism (switches that *seat*, values that *settle*), 150–250ms, one
  property animated well rather than five poorly, and hover states that reward
  attention without demanding it.
- **Figcomponents-style primitives**: buttons and data displays as flat, precise,
  hairline-borata surfaces — not soft-shadowed pills.

## 3. Color tokens

Computed values (script in session scratchpad; WCAG 2.x relative luminance):

### Surfaces & neutrals (locked regardless of accent choice)

| Token        | Value     | OKLCH                  | Role |
|--------------|-----------|------------------------|------|
| `carbon`     | `#0A0A0B` | oklch(0.14 0.002 286)  | primary dark surface (near-black, no blue cast) |
| `graphite`   | `#141517` | —                      | raised dark surface / cards |
| `steel`      | `#26282C` | —                      | hairline borders on dark |
| `ash`        | `#8A8F98` | —                      | muted text on dark (AA large only — captions) |
| `titanium`   | `#B9BDC4` | —                      | body text on dark — 10.50:1 on carbon ✓ |
| `paper`      | `#F4F4F2` | oklch(0.965 0.002 106) | light surface (warm off-white, not blue-white) |
| `iron`       | `#3A3D42` | —                      | body text on paper — 9.90:1 ✓ |
| carbon↔paper |           |                        | 17.97:1 ✓ |

### Accent — one hue, surface-tuned pair. PICK ONE CANDIDATE (Q1)

A physical constraint found by computation, not taste: **no saturated orange passes
4.5:1 on both near-black and off-white** — the required luminance windows don't
overlap. Every serious design system solves this with one hue at two surface-tuned
values. Each candidate below is therefore a pair sharing one hue angle (~37–38°):

| Candidate | On-dark value | OKLCH | vs carbon | On-light value | OKLCH | vs paper |
|---|---|---|---|---|---|---|
| **A "Molten"** (recommended) | `#FF4D00` | oklch(0.668 0.224 37.0) | **5.95:1** ✓ text AA | `#B93A00` | oklch(0.530 0.172 38.4) | **5.20:1** ✓ text AA |
| B "Furnace" | `#E8490F` | oklch(0.626 0.204 36.9) | 5.08:1 ✓ | `#AC3A0C` | oklch(0.508 0.158 38.6) | 5.67:1 ✓ |
| C "Ember" | `#D64000` | oklch(0.586 0.195 37.2) | 4.33:1 (large/UI only) | `#A83400` | oklch(0.493 0.160 38.5) | 6.04:1 ✓ |

- Each pair's on-dark value also clears 3:1 (UI component minimum) on paper, and
  vice versa, so an accent-filled button is legal on either surface; *text-level*
  accent usage always uses the surface's tuned value.
- **Anti-terracotta check:** the AI-tell `#D97757` is oklch(0.672 **0.131** 38.8).
  Candidate A shares the hue region but carries **71% more chroma** (0.224 vs
  0.131) — that chroma is the difference between induction heat and clay. B and C
  trade a little heat for gravity.
- **Recommendation: A "Molten"** — hottest read, both members pass text AA on
  their native surfaces, largest distance from both traps (safety-vest orange sits
  ~55–70° hue; terracotta sits at low chroma).
- Spend rules (locked): CTAs, key data points (the RM figure in the calculator,
  MD deltas), one motion accent in the flagship scene, and `:focus-visible` rings.
  **Never** as background wash, gradient stop, section tint, or icon decoration.

## 4. Type

| Role | Face | Why |
|---|---|---|
| Display | **Archivo** (variable, weights 500–700, tracking −0.03 to −0.045em) | Grotesque with industrial-signage heritage; reads engineered at 96px+ without the "trendy startup" cast Space Grotesk has acquired. Supports the Tesla-style oversized-tight setting. |
| Text | **Inter** (400/500) | Already in repo, neutral, excellent at 15–17px. Not a statement — that's the point. |
| Data | **IBM Plex Mono** (400/500) | All numerals in calculators, charts, spec tables. Tabular figures, engineering-document heritage. Numbers in mono are the quiet trust signal of this whole system. |

Scale (desktop → mobile): display 96/64 → 44, h2 44 → 30, h3 24 → 20,
body 17 → 16, caption 13, data 15 mono. Line-height: display 0.98, body 1.6.

## 5. Spacing & structure

- 4px base grid. Section vertical rhythm: 128px desktop / 80px mobile (`py-32/py-20`).
- Max content width 1240px; full-bleed permitted only for the hero, the flagship
  scene, and section-divider rules.
- **Corner radius: 2px globally** (data panels may use 4px). No pills, no rounded-2xl.
  Hairline borders (`steel` at 1px) instead of shadows; shadows only where physics
  demands (one hero panel, max).
- No icon-in-circle grids. Segment/industry lists render as engineering schedule
  tables — ruled rows, mono index numbers (01, 02…), no clipart.

## 6. Motion tokens

| Token | Value | Use |
|---|---|---|
| `--ease-settle` | `cubic-bezier(0.16, 1, 0.3, 1)` | reveals, fades — decisive arrival, no bounce |
| `--ease-relay`  | `cubic-bezier(0.7, 0, 0.2, 1)` | mechanical moves — the hero type seating, switch states |
| `--dur-tick` | 150ms | hovers, focus |
| `--dur-move` | 400ms | reveals |
| `--dur-scene` | 900ms | hero settle, section transitions |

- GSAP ScrollTrigger for section reveals only — opacity + ≤24px translate, once,
  no scrub-driven parallax carnival.
- `prefers-reduced-motion`: every animated element has a static final-state render;
  3D canvases render a pre-composed static frame (no canvas mount at all).
- No 3D canvas mounts until its section approaches the viewport (IntersectionObserver
  + `next/dynamic`, `ssr: false`). R3F/three/GSAP chunks lazy-loaded, off the LCP path.

## 7. Signature moments — proposed budget: exactly 3 (Q2)

1. **Hero kinetic type** (homepage only): headline as extruded machined-aluminum
   letterforms that drop and seat like a relay closing (`--ease-relay`, staggered
   ~80ms), one slow specular sweep, then the canvas freezes — zero ongoing GPU cost.
   Reduced-motion/low-power: pre-rendered static frame of the seated type.
2. **One flagship 3D scene** — recommendation: **Living Battery Stack**: a BESS
   cabinet cross-section that assembles as you scroll into it (cells → module →
   rack → cabinet), with one accent-colored energy pulse tracing the busbar when
   assembly completes, then idles static. Why over the alternatives: it's a product
   beauty shot (Tesla's actual pattern), it's achievable at *high* craft in this
   scope, and it gives the industrial-materials vocabulary (§2) its centerpiece.
   The Malaysia grid-topology scene is the more original idea but is the riskiest
   to execute at studio quality — half-executed it reads as a student reel, and it
   duplicates the story the 2D demand-curve chart already tells well.
3. **Calculator settle** (2D, `motion` package): the layered bill visualizer
   recomposing + RM figure count-up with a mono-numeral odometer settle. This is
   the moment a CFO actually cares about; it stays SVG/Canvas per the standing
   decision — no 3D spent on data.

Everything else on the site: static, hairline-precise, `--dur-tick` hovers.

## 8. Hero wireframe (desktop)

```
┌──────────────────────────────────────────────────────────────────┐
│  FARADAYBESS            Services  About  Blog  Contact  [Estimate]│  <- hairline header,
│                                                                    │     transparent over hero
│                                                                    │
│      ambient shader layer: carbon->graphite drift, grain,         │
│      near-invisible; NO accent in gradient                        │
│                                                                    │
│      REDUCE TNB MAXIMUM                                            │  <- 3D machined-aluminum
│      DEMAND CHARGES WITH                                           │     extruded type; drops+
│      BATTERY STORAGE                                               │     seats on load, specular
│                                                                    │     sweep, then static
│      Safe, properly sized and professionally commissioned          │  <- Inter, titanium
│      BESS for C&I facilities in Peninsular Malaysia.               │
│                                                                    │
│      [ Estimate your MD savings ]   Upload your TNB bill →        │  <- accent CTA + quiet link
│                                                                    │
│      ── Energy-audit-led sizing · Supply, install, commission ·   │  <- single ruled line,
│         Standalone & solar-integrated ──                           │     mono caption, no cards
│                                                                    │
│                                    ▎scroll                        │
└──────────────────────────────────────────────────────────────────┘
mobile (<768): type set 44px, 3D letterforms replaced by static frame at
<414px unless device reports fine pointer + no reduced-motion; CTAs stack.
```

## 9. IA & copy (locked to SEO doc)

Routes: `/` `/services` `/about` `/blog` `/contact` `/careers` — meta titles,
meta descriptions, H1s, keyword clusters, and section order exactly per the
strategy doc. Homepage flow: Hero → Problem → Who we serve → What we do →
Technical credibility → Process → CTA → FAQ. Sentence-level copy rewritten for
confidence (per §6 license) without touching keywords or structure. No invented
stats; placeholders marked `[[CONFIRM: …]]`. Trust signals: neutral present-tense
descriptions only ("designed to Malaysian compliance and safety requirements"),
no badges/claims until each registration status is confirmed (§7).

## 10. Stack changes on approval

Remove `framer-motion` → add `motion`; add `three` + `@react-three/fiber` +
`@react-three/drei`, `gsap`, `@shadergradient/react` (evaluate; drop if it drags
in postprocessing weight — fallback shader is ~60 lines). Perf gate: 3D chunks
lazy + below-fold; LCP element is the hero H1 text/static frame, never the canvas.

## 11. Files to be removed or replaced (Q4 — confirm before deletion)

| Path | Fate | Why |
|---|---|---|
| `components/hero/*` (Hero, FieldLines, PeakShavingChart) | replace | old visual system (red accent, glass cards, glow blobs) |
| `components/sections/*` (11 files) | replace | section set doesn't match SEO doc; visual system replaced |
| `components/ui/*` (Button, Magnetic, Reveal, SectionHeading, Wordmark) | rebuild to new tokens | Magnetic-button effect is dropped (gimmick fails the factory-owner test) |
| `lib/copy.ts` | rewrite from SEO doc | current copy diverges from source of truth |
| `tailwind.config.ts` theme block | replace with §3–6 tokens | three accents + gradient washes violate the system |
| `app/globals.css` | rewrite | ties to old tokens |
| `app/layout.tsx` | rework (keep structure/JSON-LD, new meta per SEO doc, new fonts) | |
| `framer-motion` dependency | remove | renamed to `motion` |

Nothing else is deleted. No backend logic or URL slugs exist yet to preserve;
existing `/` slug kept.

## 12. Open questions blocking build

- **Q1** — Accent: A Molten / B Furnace / C Ember (rec: A)
- **Q2** — Flagship 3D: Living Battery Stack / grid-topology / energy-flow (rec: Stack)
- **Q3** — The TNB calculator described in the brief as already built does **not
  exist in this repo**. Is it in another repo/session to be ported, or do I build
  it fresh to the described spec (MD/kWh sliders, presets, layered bill visualizer,
  count-up, RM30.19 + RM66.87 = RM97.06/kW combined MD charge)?
- **Q4** — Confirm the removal/replacement list in §11.
