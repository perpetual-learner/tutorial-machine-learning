import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import PeakShavingChart from "@/components/hero/PeakShavingChart";
import { peakShaving } from "@/lib/copy";

export default function PeakShaving() {
  return (
    <section id="peak-shaving" className="relative bg-ink py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-electric/[0.06] blur-[140px]" />
      <div className="container-px relative grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow={peakShaving.eyebrow}>
            {peakShaving.heading}
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-[16.5px] leading-relaxed text-mist">
              {peakShaving.body}
            </p>
          </Reveal>

          <ul className="mt-9 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {peakShaving.benefits.map((b, i) => (
              <Reveal as="li" key={b} delay={0.05 * i}>
                <span className="flex items-start gap-3 text-[15px] text-snow">
                  <svg
                    viewBox="0 0 16 16"
                    className="mt-0.5 h-4 w-4 shrink-0 text-electric"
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
                  {b}
                </span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <div className="mt-10 border-l-2 border-current pl-6">
              <p className="font-display text-lg font-medium tracking-tight text-ash">
                {peakShaving.punchline[0]}
              </p>
              <p className="font-display text-lg font-medium tracking-tight text-snow">
                <span className="gradient-text">{peakShaving.punchline[1]}</span>
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-[22px] border border-white/[0.09] bg-gradient-to-b from-white/[0.05] to-transparent p-2.5 backdrop-blur-sm">
            <div className="rounded-[14px] border border-white/[0.06] bg-ink/70">
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
                <span className="text-[12.5px] font-medium tracking-tight text-mist">
                  Demand curve · before vs after
                </span>
                <span className="flex items-center gap-3 text-[11px] text-ash">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-current" /> raw
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-electric" /> shaved
                  </span>
                </span>
              </div>
              <div className="px-3 pb-4 pt-4">
                <PeakShavingChart className="h-[280px] w-full sm:h-[320px]" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
