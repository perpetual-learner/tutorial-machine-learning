import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { careersMeta, careersPage } from "@/lib/copy";

export const metadata: Metadata = {
  title: careersMeta.title,
  description: careersMeta.description,
};

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title={careersPage.h1}>
        {careersPage.body.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </PageHero>
      <div className="bg-carbon">
        <div className="container-px py-20 md:py-28">
          <p className="eyebrow">Openings</p>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-titanium">
            No positions are listed yet. Check back, or write to us via the{" "}
            <a href="/contact" className="text-paper underline underline-offset-4">
              contact page
            </a>
            .
          </p>
        </div>
      </div>
    </>
  );
}
