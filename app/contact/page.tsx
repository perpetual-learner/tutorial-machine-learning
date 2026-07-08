import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { contactMeta, contactPage } from "@/lib/copy";

export const metadata: Metadata = {
  title: contactMeta.title,
  description: contactMeta.description,
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title={contactPage.h1}>
        {contactPage.opening.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </PageHero>

      <div className="bg-carbon">
        <div className="container-px grid gap-14 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">What your bill tells us</p>
            <p className="mt-5 max-w-md text-[15.5px] leading-relaxed text-titanium">
              {contactPage.supporting}
            </p>
            <ul className="mt-10 max-w-md">
              {[
                "We review your maximum demand pattern and tariff category",
                "We screen whether BESS can shave your peaks economically",
                "You get a practical assessment — not a sales pitch",
              ].map((s, i) => (
                <li key={s} className="sched-row !py-4">
                  <span className="sched-index">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[14.5px] leading-6 text-titanium">{s}</span>
                </li>
              ))}
              <li className="rule" />
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </>
  );
}
