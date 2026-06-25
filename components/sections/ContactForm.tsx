"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { finalCta, brand } from "@/lib/copy";

const inputCls =
  "w-full rounded-xl border border-white/[0.1] bg-white/[0.03] px-4 py-3 text-[15px] text-snow placeholder:text-ash/60 outline-none transition-colors focus:border-electric/60 focus:bg-white/[0.05]";
const labelCls = "mb-1.5 block text-[13px] font-medium text-mist";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // UI-only: no backend. Show success state.
    setSubmitted(true);
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-[400px] w-[400px] rounded-full bg-current/15 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[360px] w-[360px] rounded-full bg-electric/10 blur-[130px]" />

      <div className="container-px relative grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* left — pitch */}
        <div className="flex flex-col">
          <Reveal>
            <Eyebrow>{finalCta.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-7 font-display text-3xl font-semibold leading-[1.08] tracking-tightest text-snow sm:text-4xl md:text-[46px]">
              {finalCta.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-[16.5px] leading-relaxed text-mist">
              {finalCta.body}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5">
              <svg
                viewBox="0 0 16 16"
                className="mt-0.5 h-5 w-5 shrink-0 text-electric"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 1.5 13.5 4v3.8c0 3.3-2.3 5.6-5.5 6.7-3.2-1.1-5.5-3.4-5.5-6.7V4L8 1.5Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-[14.5px] leading-relaxed text-ash">
                {finalCta.supporting}
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-auto pt-10 font-display text-sm font-medium tracking-tight text-ash">
              {brand.tagline}
            </p>
          </Reveal>
        </div>

        {/* right — form card */}
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-white/[0.09] bg-gradient-to-b from-white/[0.05] to-transparent p-1.5 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <div className="rounded-[20px] border border-white/[0.06] bg-ink/80 p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[460px] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 14,
                        delay: 0.1,
                      }}
                      className="grid h-16 w-16 place-items-center rounded-2xl bg-current-gradient"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-8 w-8 text-white"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="m5 12.5 4.5 4.5L19 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.div>
                    <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-snow">
                      Request received
                    </h3>
                    <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-mist">
                      Thank you. We&apos;ll review your details and Maximum
                      Demand exposure, then come back with a practical view of
                      your savings opportunity.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-[14px] font-medium text-electric transition-opacity hover:opacity-80"
                    >
                      Submit another bill
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <h3 className="font-display text-xl font-semibold tracking-tight text-snow">
                      Get your free MD savings estimate
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls} htmlFor="name">
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          required
                          className={inputCls}
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className={labelCls} htmlFor="company">
                          Company
                        </label>
                        <input
                          id="company"
                          name="company"
                          className={inputCls}
                          placeholder="Company name"
                        />
                      </div>
                      <div>
                        <label className={labelCls} htmlFor="email">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          className={inputCls}
                          placeholder="you@company.com"
                        />
                      </div>
                      <div>
                        <label className={labelCls} htmlFor="phone">
                          Phone number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          className={inputCls}
                          placeholder="+60"
                        />
                      </div>
                      <div>
                        <label className={labelCls} htmlFor="state">
                          State
                        </label>
                        <select id="state" name="state" className={inputCls} defaultValue="">
                          <option value="" disabled>
                            Select state
                          </option>
                          {finalCta.states.map((s) => (
                            <option key={s} value={s} className="bg-carbon">
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls} htmlFor="facility">
                          Type of facility
                        </label>
                        <select
                          id="facility"
                          name="facility"
                          className={inputCls}
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select facility
                          </option>
                          {finalCta.facilityTypes.map((f) => (
                            <option key={f} value={f} className="bg-carbon">
                              {f}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls} htmlFor="bill">
                          Avg monthly bill (RM)
                        </label>
                        <input
                          id="bill"
                          name="bill"
                          className={inputCls}
                          placeholder="e.g. 80,000"
                        />
                      </div>
                      <div>
                        <label className={labelCls} htmlFor="md">
                          Current MD charge (if known)
                        </label>
                        <input
                          id="md"
                          name="md"
                          className={inputCls}
                          placeholder="RM / kW"
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelCls} htmlFor="upload">
                        Upload electricity bill
                      </label>
                      <label
                        htmlFor="upload"
                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-3.5 text-[14px] text-ash transition-colors hover:border-electric/50 hover:text-mist"
                      >
                        <svg
                          viewBox="0 0 16 16"
                          className="h-4 w-4 text-electric"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M8 11V3m0 0L5 6m3-3 3 3M3 11v1.5A1.5 1.5 0 0 0 4.5 14h7a1.5 1.5 0 0 0 1.5-1.5V11"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {fileName || "PDF or image — drop your latest TNB bill"}
                      </label>
                      <input
                        id="upload"
                        name="upload"
                        type="file"
                        accept=".pdf,image/*"
                        className="sr-only"
                        onChange={(e) =>
                          setFileName(e.target.files?.[0]?.name ?? "")
                        }
                      />
                    </div>

                    <div>
                      <label className={labelCls} htmlFor="message">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        className={`${inputCls} resize-none`}
                        placeholder="Anything we should know about your site?"
                      />
                    </div>

                    <Button type="submit" variant="primary" className="mt-1 w-full">
                      {brand.secondaryCta}
                    </Button>
                    <p className="text-center text-[12.5px] text-ash/70">
                      No hard selling. We respond with a practical assessment.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
