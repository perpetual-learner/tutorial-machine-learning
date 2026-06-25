import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { problem } from "@/lib/copy";

export default function Problem() {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-px">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={problem.eyebrow}>
            {problem.heading}
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-7 text-[16.5px] leading-relaxed text-mist">
              {problem.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {problem.drivers.map((d, i) => (
            <Reveal key={d} delay={0.04 * i}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-carbon/60 p-5 transition-colors hover:border-current/40">
                <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-current/10 blur-xl opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="font-display text-[12px] font-semibold tabular-nums text-ash">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[15px] font-medium leading-snug text-snow">
                  {d}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-12 max-w-2xl text-[17px] leading-relaxed text-ash">
            {problem.punchline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
