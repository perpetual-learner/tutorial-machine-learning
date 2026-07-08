import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { whatWeDo } from "@/lib/copy";

export default function WhatWeDo() {
  return (
    <section className="bg-carbon">
      <div className="container-px grid gap-12 py-20 md:py-32 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <SectionHeading index="04" eyebrow="What FaradayBESS does">
              {whatWeDo.h2}
            </SectionHeading>
            <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-titanium">
              {whatWeDo.body}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul>
            {whatWeDo.bullets.map((b, i) => (
              <li key={b} className="sched-row">
                <span className="sched-index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15.5px] leading-6 text-titanium">{b}</span>
              </li>
            ))}
          </ul>
          <div className="rule" />
        </Reveal>
      </div>
    </section>
  );
}
