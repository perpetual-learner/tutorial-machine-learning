import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { segments } from "@/lib/copy";

/** Light band. Customer segments as an engineering schedule table — no icon grids. */
export default function Segments() {
  return (
    <section className="on-paper bg-paper text-iron">
      <div className="container-px py-20 md:py-32">
        <Reveal>
          <SectionHeading index="03" eyebrow="Who we serve" tone="light">
            {segments.h2}
          </SectionHeading>
          <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-iron">
            {segments.intro}
          </p>
        </Reveal>

        <ul className="mt-14">
          {segments.items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 0.05}>
              <div className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-carbon/15 py-7 sm:grid-cols-[4.5rem_1fr] sm:gap-6 lg:grid-cols-[4.5rem_1.1fr_1.4fr]">
                <span className="font-mono text-[13px] leading-7 text-carbon/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-carbon sm:text-2xl">
                  {item.title}
                </h3>
                <div className="col-start-2 sm:col-start-2 lg:col-start-3">
                  <p className="text-[15.5px] leading-relaxed">{item.body}</p>
                  <p className="mt-3 font-mono text-[12.5px] leading-relaxed text-carbon/55">
                    {item.examples}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
        <div className="rule-light" />
      </div>
    </section>
  );
}
