import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { personas } from "@/lib/copy";

export default function Personas() {
  return (
    <section className="relative bg-ink py-24 md:py-32">
      <div className="container-px">
        <SectionHeading eyebrow={personas.eyebrow} className="max-w-3xl">
          {personas.heading}
        </SectionHeading>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {personas.cards.map((c, i) => (
            <Reveal key={c.role} delay={0.07 * i}>
              <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-carbon/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                <div className="absolute inset-x-0 top-0 h-px bg-current-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="font-display text-[13px] font-semibold uppercase tracking-wider text-current">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-[18px] font-semibold leading-snug tracking-tight text-snow">
                  {c.role}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-ash">
                  {c.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-12 font-display text-xl font-medium tracking-tight text-mist sm:text-2xl">
            Same mission. Different lens.{" "}
            <span className="gradient-text">
              Reduce unnecessary electricity cost.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
