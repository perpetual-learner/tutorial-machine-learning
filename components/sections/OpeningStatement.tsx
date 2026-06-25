import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { opening } from "@/lib/copy";

export default function OpeningStatement() {
  return (
    <section id="opening" className="relative bg-ink py-24 md:py-36">
      <div className="container-px">
        <Reveal>
          <Eyebrow>{opening.eyebrow}</Eyebrow>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-7 max-w-4xl font-display text-3xl font-semibold leading-[1.1] tracking-tightest text-snow sm:text-4xl md:text-[52px]">
            {opening.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          {opening.body.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="text-[16.5px] leading-relaxed text-mist">{p}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-col gap-1 border-l-2 border-current pl-6">
            <p className="font-display text-xl font-medium tracking-tight text-ash sm:text-2xl">
              {opening.punchline[0]}
            </p>
            <p className="font-display text-xl font-medium tracking-tight text-snow sm:text-2xl">
              <span className="gradient-text">{opening.punchline[1]}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
