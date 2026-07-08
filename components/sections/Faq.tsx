import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/copy";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/** Native details/summary — accessible, zero JS. */
export default function Faq() {
  return (
    <section className="border-t border-steel bg-carbon">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container-px grid gap-12 py-20 md:py-32 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionHeading index="08" eyebrow="FAQ">
            {faqs.h2}
          </SectionHeading>
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            {faqs.items.map((f) => (
              <details key={f.q} className="group border-t border-steel">
                <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 text-[16px] font-medium tracking-tight text-paper [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="font-mono text-[15px] text-ash transition-transform duration-tick ease-relay group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-titanium">
                  {f.a}
                </p>
              </details>
            ))}
            <div className="rule" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
