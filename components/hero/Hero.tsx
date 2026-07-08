"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { hero } from "@/lib/copy";

// The 3D chunk stays off the critical path: dynamic, ssr:false, and only
// requested after idle on motion-allowed, ≥768px, fine-pointer viewports.
const KineticType = dynamic(() => import("./KineticType"), { ssr: false });

type Phase = "dom" | "canvas-loading" | "canvas" | "settled";

export default function Hero() {
  const [phase, setPhase] = useState<Phase>("dom");
  const [mount3D, setMount3D] = useState(false);
  const [fitFraction, setFitFraction] = useState(0.9);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const headlineWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motionOK = window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    ).matches;
    const wideEnough = window.matchMedia("(min-width: 768px)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!(motionOK && wideEnough && finePointer)) return;

    const begin = () => {
      // size the 3D type to the widest rendered DOM line so the swap is 1:1;
      // the canvas box itself is display:none here, so derive its width from
      // the visible wrapper plus the fixed ±32px x-bleed
      const wrap = headlineWrapRef.current?.getBoundingClientRect();
      const widest = Math.max(
        ...lineRefs.current.map((el) => el?.getBoundingClientRect().width ?? 0)
      );
      if (wrap && wrap.width > 0 && widest > 0) {
        const fraction = widest / (wrap.width + 64);
        if (Number.isFinite(fraction) && fraction > 0.05 && fraction <= 1) {
          setFitFraction(fraction);
        }
      }
      setMount3D(true);
      setPhase("canvas-loading");
    };
    // Safari still ships without requestIdleCallback in some versions
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(begin);
      return () => window.cancelIdleCallback(handle);
    }
    const handle = window.setTimeout(begin, 200);
    return () => window.clearTimeout(handle);
  }, []);

  const canvasActive = phase === "canvas" || phase === "settled";

  return (
    <section className="ambient relative overflow-hidden">
      {/* grain + slow drift live in CSS; static under reduced motion */}
      <div className="ambient-drift absolute inset-0" aria-hidden />
      <div className="grain absolute inset-0" aria-hidden />

      <div className="container-px relative flex min-h-[100svh] flex-col items-center justify-center pb-16 pt-28 text-center md:pb-20 md:pt-32">
        <p className="eyebrow mb-9">
          C&amp;I battery energy storage — Peninsular Malaysia
        </p>

        {/* Headline: DOM text is the LCP element and the permanent a11y/SEO
            source. The canvas is pure presentation layered above it. */}
        <div ref={headlineWrapRef} className="relative w-full">
          <h1
            className={`mx-auto max-w-6xl font-display font-semibold leading-[1.02] tracking-display text-paper transition-opacity duration-tick ${
              canvasActive ? "opacity-0" : "opacity-100"
            }`}
            style={{
              fontSize: "clamp(40px, 6.9vw, 100px)",
              backgroundImage:
                "linear-gradient(180deg,#EDEEF1 0%,#C4C8CE 58%,#878C95 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {hero.h1Lines.map((line, i) => (
              <span key={line} className="block">
                <span
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  className="inline-block"
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div
            className={`absolute -inset-x-8 -inset-y-[55%] ${
              mount3D
                ? `transition-opacity duration-move ${
                    canvasActive ? "opacity-100" : "opacity-0"
                  }`
                : "hidden"
            }`}
            aria-hidden
          >
            {mount3D && (
              <KineticType
                lines={hero.h1Lines}
                fitFraction={fitFraction}
                onReady={() => setPhase("canvas")}
                onSettled={() => setPhase("settled")}
                onFail={() => {
                  setMount3D(false);
                  setPhase("dom");
                }}
              />
            )}
          </div>
        </div>

        <p className="mt-9 max-w-2xl text-[16.5px] leading-relaxed text-titanium">
          {hero.sub}
        </p>

        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Button href="/contact">{hero.primaryCta}</Button>
          <Button href="/contact" variant="secondary">
            {hero.secondaryCta}
          </Button>
        </div>

        {/* single ruled support line — no stat cards, no icon grid */}
        <div className="rule mt-16 w-full pt-5 md:mt-24">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 font-mono text-[12.5px] uppercase tracking-[0.14em] text-ash">
            {hero.supports.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
