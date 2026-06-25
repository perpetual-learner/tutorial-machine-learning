import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { billClue } from "@/lib/copy";

export default function BillClue() {
  return (
    <section className="relative bg-cloud py-24 text-ink md:py-32">
      <div className="absolute inset-0 bg-grid-dark-on-light opacity-70" />
      <div className="container-px relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={billClue.eyebrow} dark>
            {billClue.heading}
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-md text-[16px] leading-relaxed text-ink/60">
              {billClue.body}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 rounded-2xl border border-ink/10 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(10,11,13,0.4)]">
              <p className="font-display text-lg font-medium leading-snug tracking-tight text-ink">
                {billClue.question}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {billClue.items.map((item, i) => (
              <li
                key={item}
                className="group flex items-center gap-3 bg-white px-5 py-4 transition-colors hover:bg-cloud"
              >
                <span className="font-display text-[12px] font-semibold tabular-nums text-current">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] font-medium text-ink/80">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
