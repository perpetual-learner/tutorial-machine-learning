import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { servicesMeta, servicesPage } from "@/lib/copy";

export const metadata: Metadata = {
  title: servicesMeta.title,
  description: servicesMeta.description,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title={servicesPage.h1}>
        {servicesPage.intro.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </PageHero>

      <div className="bg-carbon">
        {servicesPage.services.map((svc, i) => (
          <section
            key={svc.h2}
            className={i > 0 ? "border-t border-steel" : undefined}
          >
            <Reveal>
              <div className="container-px grid gap-10 py-16 md:py-24 lg:grid-cols-[4.5rem_1fr_1fr] lg:gap-12">
                <span className="font-mono text-[13px] leading-8 text-ash">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="max-w-md font-display text-2xl font-semibold leading-tight tracking-display text-paper sm:text-3xl">
                    {svc.h2}
                  </h2>
                  <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-titanium">
                    {svc.body}
                  </p>
                </div>
                <div className="lg:pt-1">
                  <p className="eyebrow">Includes</p>
                  <ul className="mt-4">
                    {svc.includes.map((inc) => (
                      <li
                        key={inc}
                        className="border-t border-steel py-3 text-[14.5px] leading-6 text-titanium"
                      >
                        {inc}
                      </li>
                    ))}
                    <li className="rule" />
                  </ul>
                </div>
              </div>
            </Reveal>
          </section>
        ))}
      </div>

      <section className="border-t border-steel bg-carbon">
        <div className="container-px flex flex-col items-start gap-6 py-16 md:py-24">
          <h2 className="font-display text-2xl font-semibold tracking-display text-paper sm:text-3xl">
            Start with your TNB bill.
          </h2>
          <Button href="/contact">Estimate my MD savings</Button>
        </div>
      </section>
    </>
  );
}
