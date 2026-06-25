import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { whyNow } from "@/lib/copy";

export default function WhyNow() {
  return (
    <section className="relative overflow-hidden bg-carbon py-24 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-current/10 blur-[140px]" />
      <div className="container-px relative">
        <Reveal>
          <Eyebrow>{whyNow.eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-7 max-w-4xl font-display text-3xl font-semibold leading-[1.1] tracking-tightest text-snow sm:text-4xl md:text-[48px]">
            {whyNow.heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-[16.5px] leading-relaxed text-mist">
            {whyNow.body}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-12 font-display text-2xl font-semibold leading-tight tracking-tight text-snow sm:text-3xl md:text-[40px]">
            The next industrial advantage is{" "}
            <span className="gradient-text animate-sheen">
              energy intelligence.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
