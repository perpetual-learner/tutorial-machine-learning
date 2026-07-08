import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { blogMeta, blogPage } from "@/lib/copy";

export const metadata: Metadata = {
  title: blogMeta.title,
  description: blogMeta.description,
};

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title={blogPage.h1}>
        <p>{blogPage.intro}</p>
      </PageHero>

      <div className="bg-carbon">
        <div className="container-px py-16 md:py-24">
          {blogPage.categories.map((cat, i) => (
            <Reveal key={cat.title}>
              <section
                className={`grid gap-8 py-12 md:py-16 lg:grid-cols-[4.5rem_1fr_1.2fr] ${
                  i > 0 ? "border-t border-steel" : ""
                }`}
              >
                <span className="font-mono text-[13px] leading-7 text-ash">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="max-w-sm font-display text-xl font-semibold leading-snug tracking-tight text-paper sm:text-2xl">
                    {cat.title}
                  </h2>
                  <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-titanium">
                    {cat.blurb}
                  </p>
                </div>
                <div>
                  <p className="eyebrow">In preparation</p>
                  <ul className="mt-4">
                    {cat.upcoming.map((title) => (
                      <li
                        key={title}
                        className="border-t border-steel py-3.5 text-[14.5px] leading-6 text-ash"
                      >
                        {title}
                      </li>
                    ))}
                    <li className="rule" />
                  </ul>
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
