"use client";

import { useEffect, useId, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { homeCta } from "@/lib/copy";
import {
  DEFAULT_ENERGY_RM_PER_KWH,
  MD_REDUCTION_PRESETS,
  MD_RM_PER_KW,
  TARIFF,
  formatKW,
  formatRM,
  savings,
} from "@/lib/tariff";

/**
 * Signature moment #3 (2D by standing decision): the layered bill visualizer
 * recomposes and the annual figure settles with a mono-numeral count-up.
 * The savings math uses only the client-confirmed MD charge (RM 97.06/kW);
 * the energy layer is context, driven by the visitor's own inputs.
 */

function CountUp({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      prev.current = value;
      return;
    }
    const controls = animate(prev.current, value, {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(v),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value, reduce]);

  return (
    <span className="font-mono tabular-nums text-accent">
      {formatRM(display)}
    </span>
  );
}

function Slider({
  label,
  unit,
  min,
  max,
  step,
  value,
  onChange,
  format,
}: {
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  const id = useId();
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[14px] font-medium text-titanium">
          {label}
        </label>
        <output
          htmlFor={id}
          className="font-mono text-[15px] tabular-nums text-paper"
        >
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={`${label} (${unit})`}
        className="mt-2"
      />
    </div>
  );
}

/** stacked horizontal bill bar */
function BillBar({
  label,
  energyRM,
  kapasitiRM,
  rangkaianRM,
  scaleRM,
  shavedRM = 0,
}: {
  label: string;
  energyRM: number;
  kapasitiRM: number;
  rangkaianRM: number;
  scaleRM: number;
  shavedRM?: number;
}) {
  const pct = (v: number) => `${Math.max((v / scaleRM) * 100, 0)}%`;
  const total = energyRM + kapasitiRM + rangkaianRM;
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-ash">
          {label}
        </span>
        <span className="font-mono text-[13px] tabular-nums text-titanium">
          {formatRM(total)}/mo
        </span>
      </div>
      <div className="mt-2 flex h-9 w-full" role="img" aria-label={`${label}: energy ${formatRM(energyRM)}, capacity charge ${formatRM(kapasitiRM)}, network charge ${formatRM(rangkaianRM)}${shavedRM > 0 ? `, ${formatRM(shavedRM)} removed` : ""}`}>
        <div className="h-full bg-[#2E3136]" style={{ width: pct(energyRM) }} />
        <div className="h-full bg-[#565B63]" style={{ width: pct(kapasitiRM) }} />
        <div className="h-full bg-[#8A8F98]" style={{ width: pct(rangkaianRM) }} />
        {shavedRM > 0 && (
          <div
            className="h-full border border-dashed border-accent/70"
            style={{ width: pct(shavedRM) }}
          />
        )}
      </div>
    </div>
  );
}

export default function Calculator() {
  const [peakKW, setPeakKW] = useState(800);
  const [monthlyKWh, setMonthlyKWh] = useState(250_000);
  const [energyRate, setEnergyRate] = useState(DEFAULT_ENERGY_RM_PER_KWH);
  const [mdReduction, setMdReduction] = useState<number>(0.15);

  const result = savings({ peakKW, monthlyKWh, energyRate, mdReduction });
  const scaleRM = result.before.totalRM;

  return (
    <section id="calculator" className="border-t border-steel bg-carbon">
      <div className="container-px py-20 md:py-32">
        <Reveal>
          <SectionHeading index="07" eyebrow="Estimate">
            {homeCta.h2}
          </SectionHeading>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-titanium">
            {homeCta.body}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-px border border-steel bg-steel lg:grid-cols-[1fr_1.3fr]">
            {/* inputs */}
            <div className="space-y-8 bg-graphite p-6 sm:p-8">
              <Slider
                label="Peak maximum demand"
                unit="kW"
                min={100}
                max={5000}
                step={10}
                value={peakKW}
                onChange={setPeakKW}
                format={formatKW}
              />
              <Slider
                label="Monthly consumption"
                unit="kWh"
                min={10_000}
                max={2_000_000}
                step={5_000}
                value={monthlyKWh}
                onChange={setMonthlyKWh}
                format={(v) => `${v.toLocaleString("en-MY")} kWh`}
              />

              <div>
                <span className="text-[14px] font-medium text-titanium">
                  MD reduction target
                </span>
                <div
                  role="group"
                  aria-label="MD reduction presets"
                  className="mt-3 grid grid-cols-4 gap-px border border-steel bg-steel"
                >
                  {MD_REDUCTION_PRESETS.map((r) => {
                    const active = Math.abs(mdReduction - r) < 0.001;
                    return (
                      <button
                        key={r}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMdReduction(r)}
                        className={`h-11 font-mono text-[14px] tabular-nums transition-colors duration-tick ${
                          active
                            ? "bg-accent text-carbon"
                            : "bg-graphite text-titanium hover:text-paper"
                        }`}
                      >
                        {Math.round(r * 100)}%
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4">
                  <Slider
                    label="Fine-tune"
                    unit="percent"
                    min={5}
                    max={40}
                    step={1}
                    value={Math.round(mdReduction * 100)}
                    onChange={(v) => setMdReduction(v / 100)}
                    format={(v) => `${v}%`}
                  />
                </div>
              </div>

              <div className="border-t border-steel pt-5">
                <Slider
                  label="Blended energy rate (your bill)"
                  unit="RM per kWh"
                  min={0.2}
                  max={0.8}
                  step={0.01}
                  value={energyRate}
                  onChange={setEnergyRate}
                  format={(v) => `RM ${v.toFixed(2)}/kWh`}
                />
                <p className="mt-2 font-mono text-[11.5px] leading-relaxed text-ash">
                  Context only — savings are computed from the MD charge, not
                  this rate.
                </p>
              </div>
            </div>

            {/* outputs */}
            <div className="flex flex-col justify-between gap-10 bg-graphite p-6 sm:p-8">
              <div className="space-y-7">
                <BillBar
                  label="Current bill"
                  energyRM={result.before.energyRM}
                  kapasitiRM={result.before.kapasitiRM}
                  rangkaianRM={result.before.rangkaianRM}
                  scaleRM={scaleRM}
                />
                <BillBar
                  label="With BESS peak shaving"
                  energyRM={result.after.energyRM}
                  kapasitiRM={result.after.kapasitiRM}
                  rangkaianRM={result.after.rangkaianRM}
                  scaleRM={scaleRM}
                  shavedRM={result.monthlyRM}
                />
                <ul className="flex flex-wrap gap-x-6 gap-y-1.5 font-mono text-[11.5px] text-ash">
                  <li className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 bg-[#2E3136]" /> Energy
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 bg-[#565B63]" /> Caj Kapasiti (RM
                    {TARIFF.kapasitiRMPerKW.toFixed(2)}/kW)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 bg-[#8A8F98]" /> Caj Rangkaian (RM
                    {TARIFF.rangkaianRMPerKW.toFixed(2)}/kW)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 border border-dashed border-accent/70" />{" "}
                    Shaved
                  </li>
                </ul>
              </div>

              <div className="grid gap-px border border-steel bg-steel sm:grid-cols-3">
                <div className="bg-carbon p-5">
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-ash">
                    MD shaved
                  </p>
                  <p className="mt-2 font-mono text-xl tabular-nums text-paper">
                    {formatKW(result.shavedKW)}
                  </p>
                </div>
                <div className="bg-carbon p-5">
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-ash">
                    Monthly saving
                  </p>
                  <p className="mt-2 font-mono text-xl tabular-nums text-paper">
                    {formatRM(result.monthlyRM)}
                  </p>
                </div>
                <div className="bg-carbon p-5">
                  <p className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-ash">
                    Annual saving
                  </p>
                  <p className="mt-2 text-xl">
                    <CountUp value={result.annualRM} />
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 max-w-3xl font-mono text-[11.5px] leading-relaxed text-ash">
            Combined maximum demand charge of RM {MD_RM_PER_KW.toFixed(2)}/kW/month
            (Caj Kapasiti RM {TARIFF.kapasitiRMPerKW.toFixed(2)} + Caj Rangkaian RM{" "}
            {TARIFF.rangkaianRMPerKW.toFixed(2)}, post-July-2025 TNB structure,
            medium-voltage C&amp;I). Indicative estimate — actual savings depend on
            your load profile, tariff category and peak duration. Request a bill
            review for a verified figure.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact">{homeCta.cta}</Button>
            <Button href="/contact" variant="secondary">
              Upload your TNB bill
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
