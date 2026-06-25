import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { notEvery } from "@/lib/copy";

export default function NotEveryFacility() {
  return (
    <section className="relative bg-cloud py-24 text-ink md:py-32">
      <div className="container-px grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={notEvery.eyebrow} dark>
            {notEvery.heading}
          </SectionHeading>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-[16px] leading-relaxed text-ink/60">
              {notEvery.body}
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center gap-4">
          {notEvery.pillars.map((p, i) => (
            <Reveal key={p} delay={0.08 * i}>
              <div className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_16px_50px_-30px_rgba(10,11,13,0.5)]">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-snow">
                  <svg
                    viewBox="0 0 16 16"
                    className="h-4 w-4"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M8 1.5 13.5 4v3.8c0 3.3-2.3 5.6-5.5 6.7-3.2-1.1-5.5-3.4-5.5-6.7V4L8 1.5Z"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="font-display text-lg font-semibold tracking-tight text-ink">
                  {p}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
