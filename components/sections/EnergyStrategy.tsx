import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { strategy } from "@/lib/copy";

export default function EnergyStrategy() {
  return (
    <section className="relative bg-cloud py-24 text-ink md:py-32">
      <div className="container-px">
        <div className="max-w-3xl">
          <SectionHeading eyebrow={strategy.eyebrow} dark>
            {strategy.heading}
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-7 text-[16px] leading-relaxed text-ink/60">
              {strategy.body}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {strategy.columns.map((col, i) => (
            <Reveal key={col.title} delay={0.08 * i}>
              <div
                className={`flex h-full flex-col rounded-2xl border p-7 transition-transform duration-300 hover:-translate-y-1 ${
                  col.highlight
                    ? "border-transparent bg-ink text-snow shadow-[0_30px_80px_-30px_rgba(255,45,45,0.4)]"
                    : "border-ink/10 bg-white text-ink"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {col.title}
                  </h3>
                  {col.highlight && (
                    <span className="rounded-full bg-current-gradient px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      Core
                    </span>
                  )}
                </div>
                <p
                  className={`mt-2 text-[14px] font-medium ${
                    col.highlight ? "text-electric" : "text-current"
                  }`}
                >
                  {col.role}
                </p>
                <ul className="mt-6 flex flex-col gap-3">
                  {col.points.map((pt) => (
                    <li
                      key={pt}
                      className={`flex items-start gap-2.5 text-[14.5px] ${
                        col.highlight ? "text-mist" : "text-ink/65"
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          col.highlight ? "bg-electric" : "bg-current"
                        }`}
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
