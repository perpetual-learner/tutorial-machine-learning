import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { industries } from "@/lib/copy";

export default function Industries() {
  const row = [...industries.items, ...industries.items];

  return (
    <section id="industries" className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="container-px">
        <SectionHeading eyebrow={industries.eyebrow} className="max-w-3xl">
          {industries.heading}
        </SectionHeading>
      </div>

      {/* marquee band */}
      <Reveal delay={0.1}>
        <div className="relative mt-14 flex flex-col gap-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-marquee gap-3">
            {row.map((item, i) => (
              <span
                key={`a-${i}`}
                className="whitespace-nowrap rounded-full border border-white/[0.08] bg-carbon/60 px-6 py-3 text-[15px] font-medium text-mist"
              >
                {item}
              </span>
            ))}
          </div>
          <div
            className="flex w-max animate-marquee gap-3"
            style={{ animationDirection: "reverse", animationDuration: "44s" }}
          >
            {row.map((item, i) => (
              <span
                key={`b-${i}`}
                className="whitespace-nowrap rounded-full border border-white/[0.08] bg-carbon/60 px-6 py-3 text-[15px] font-medium text-mist"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="container-px">
        <Reveal delay={0.15}>
          <p className="mx-auto mt-16 max-w-3xl text-center text-[17px] leading-relaxed text-ash">
            {industries.punchline}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
