import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import StackViewport from "@/components/stack/StackViewport";
import { credibility } from "@/lib/copy";

export default function Credibility() {
  return (
    <section className="overflow-hidden border-t border-steel bg-carbon">
      <div className="container-px grid items-center gap-12 py-20 md:py-32 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal>
          <SectionHeading index="05" eyebrow="Technical credibility">
            {credibility.h2}
          </SectionHeading>
          <div className="mt-8 max-w-xl space-y-5 text-[16px] leading-relaxed text-titanium">
            {credibility.body.slice(0, 2).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="font-display text-lg font-medium tracking-tight text-paper">
              {credibility.body[2]}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <StackViewport />
        </Reveal>
      </div>
    </section>
  );
}
