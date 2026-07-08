import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { process } from "@/lib/copy";

/** Light band. The delivery sequence as a numbered rail. */
export default function Process() {
  return (
    <section className="on-paper bg-paper text-iron">
      <div className="container-px py-20 md:py-32">
        <Reveal>
          <SectionHeading index="06" eyebrow="Process" tone="light">
            {process.h2}
          </SectionHeading>
        </Reveal>

        <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-5">
          {process.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.06}>
              <div className="border-t-2 border-carbon pt-5">
                <span className="font-mono text-[13px] text-carbon/50">
                  Step {i + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-carbon">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
