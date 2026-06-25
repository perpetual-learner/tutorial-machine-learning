import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { approach } from "@/lib/copy";

export default function Approach() {
  return (
    <section id="approach" className="relative bg-cloud py-24 text-ink md:py-32">
      <div className="container-px">
        <SectionHeading eyebrow={approach.eyebrow} dark className="max-w-3xl">
          {approach.heading}
        </SectionHeading>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-5">
          {approach.steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={0.06 * i} className="bg-white">
              <div className="flex h-full flex-col gap-4 p-6 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="gradient-text font-display text-3xl font-bold tracking-tight">
                    {step.n}
                  </span>
                  <span className="h-px flex-1 bg-ink/10" />
                </div>
                <h3 className="font-display text-[17px] font-semibold leading-snug tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-ink/55">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.2}>
          <div className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-2">
            {approach.punchline.map((p, i) => (
              <span key={p} className="flex items-center gap-3">
                <span className="font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                  {p}
                </span>
                {i < approach.punchline.length - 1 && (
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                )}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
