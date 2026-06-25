"use client";

import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";
import Magnetic from "@/components/ui/Magnetic";
import PeakShavingChart from "./PeakShavingChart";
import FieldLines from "./FieldLines";
import { hero } from "@/lib/copy";

export default function Hero() {
  const reduce = useReducedMotion();

  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-ink pt-28 md:pt-0"
    >
      {/* layered background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute inset-0 bg-radial-glow" />
        <FieldLines className="absolute inset-0 h-full w-full opacity-60" />
        {/* corner accent glows */}
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-current/20 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-electric/10 blur-[120px]" />
        {/* bottom fade into next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="container-px relative grid min-h-screen grid-cols-1 items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* LEFT — copy */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-7"
        >
          <motion.span
            variants={item}
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[12.5px] font-medium tracking-tight text-mist backdrop-blur-sm"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-electric" />
            </span>
            Malaysian C&I Battery Intelligence
          </motion.span>

          <h1 className="font-display text-[40px] font-semibold leading-[1.03] tracking-tightest text-snow sm:text-[54px] lg:text-[60px]">
            <motion.span variants={item} className="block">
              {hero.headline[0]}
            </motion.span>
            <motion.span variants={item} className="block">
              <span className="gradient-text animate-sheen">
                {hero.headline[1]}
              </span>
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="max-w-xl text-[16.5px] leading-relaxed text-mist"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Magnetic>
              <Button href="#contact" variant="primary">
                {hero.primaryCta}
              </Button>
            </Magnetic>
            <Button href="#contact" variant="secondary" arrow={false}>
              {hero.secondaryCta}
            </Button>
          </motion.div>

          <motion.p
            variants={item}
            className="flex items-center gap-2.5 text-[14px] text-ash"
          >
            <svg
              viewBox="0 0 16 16"
              className="h-4 w-4 text-electric"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="m3 8.5 3.2 3L13 4.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {hero.supporting}
          </motion.p>

          <motion.dl
            variants={item}
            className="mt-2 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]"
          >
            {hero.stats.map((s) => (
              <div key={s.value} className="bg-ink/40 p-4 sm:p-5">
                <dt className="gradient-text font-display text-xl font-bold tracking-tight sm:text-2xl">
                  {s.value}
                </dt>
                <dd className="mt-1 text-[12.5px] leading-snug text-ash">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* RIGHT — live monitor panel */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative rounded-[24px] border border-white/[0.09] bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-2.5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <div className="rounded-[16px] border border-white/[0.06] bg-ink/70">
              {/* monitor header */}
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-current" />
                  <span className="text-[12.5px] font-medium tracking-tight text-mist">
                    Live demand · peak shaving
                  </span>
                </div>
                <span className="rounded-full border border-electric/30 bg-electric/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-electric">
                  MD ↓
                </span>
              </div>

              {/* chart */}
              <div className="px-3 pb-3 pt-4">
                <PeakShavingChart className="h-[260px] w-full sm:h-[300px]" />
              </div>

              {/* readout footer */}
              <div className="grid grid-cols-3 gap-px border-t border-white/[0.06] bg-white/[0.02]">
                {[
                  { k: "Peak avoided", v: "↘ shaved" },
                  { k: "Load profile", v: "flattened" },
                  { k: "Strategy", v: "discharge" },
                ].map((r) => (
                  <div key={r.k} className="bg-ink/40 px-4 py-3">
                    <div className="text-[11px] uppercase tracking-wider text-ash/80">
                      {r.k}
                    </div>
                    <div className="mt-0.5 text-[13px] font-medium text-snow">
                      {r.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* floating glow badge */}
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/10 bg-ink/90 px-4 py-3 shadow-xl backdrop-blur-md sm:block">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-current-gradient">
                <svg
                  viewBox="0 0 16 16"
                  className="h-4 w-4 text-white"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M9 1 3 9h3.2L6 15l7-9h-3.6L9 1Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div>
                <div className="text-[12.5px] font-semibold text-snow">
                  Battery steps in
                </div>
                <div className="text-[11px] text-ash">at the costly peak</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
        <span className="text-[11px] uppercase tracking-[0.3em] text-ash/70">
          Scroll
        </span>
        <span className="relative h-9 w-[22px] rounded-full border border-white/15">
          <span className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 animate-bounce rounded-full bg-electric" />
        </span>
      </div>
    </section>
  );
}
