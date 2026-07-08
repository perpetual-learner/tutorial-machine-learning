import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { aboutMeta, aboutPage } from "@/lib/copy";

export const metadata: Metadata = {
  title: aboutMeta.title,
  description: aboutMeta.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title={aboutPage.h1}>
        {aboutPage.opening.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </PageHero>

      {/* Approach — light band */}
      <section className="on-paper border-b border-carbon/15 bg-paper text-iron">
        <div className="container-px grid gap-12 py-20 md:py-28 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Our approach</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-display text-carbon sm:text-4xl">
              {aboutPage.approach.h2}
            </h2>
            <div className="mt-8 max-w-xl space-y-4 text-[16px] leading-relaxed">
              {aboutPage.approach.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">We make clear</p>
            <ul className="mt-4">
              {aboutPage.approach.points.map((pt, i) => (
                <li
                  key={pt}
                  className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-carbon/15 py-5"
                >
                  <span className="font-mono text-[13px] leading-6 text-carbon/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15.5px] leading-6 text-carbon">{pt}</span>
                </li>
              ))}
              <li className="rule-light" />
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Why — the one question, oversized */}
      <section className="bg-carbon">
        <div className="container-px py-20 md:py-32">
          <Reveal>
            <p className="eyebrow">Why FaradayBESS</p>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-titanium">
              {aboutPage.why.body}
            </p>
            <blockquote className="mt-10 max-w-4xl border-l-2 border-accent pl-6 font-display text-3xl font-semibold leading-[1.1] tracking-display text-paper sm:pl-8 sm:text-4xl lg:text-[44px]">
              {aboutPage.why.question}
            </blockquote>
            <p className="mt-10 max-w-2xl text-[16px] leading-relaxed text-titanium">
              {aboutPage.why.close}
            </p>
            <div className="mt-10">
              <Button href="/contact">Estimate my MD savings</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
