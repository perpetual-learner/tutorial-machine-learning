import Hero from "@/components/hero/Hero";
import Problem from "@/components/sections/Problem";
import Segments from "@/components/sections/Segments";
import WhatWeDo from "@/components/sections/WhatWeDo";
import Credibility from "@/components/sections/Credibility";
import Process from "@/components/sections/Process";
import Calculator from "@/components/calculator/Calculator";
import Faq from "@/components/sections/Faq";

// Section order per the SEO strategy doc's homepage flow.
export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Segments />
      <WhatWeDo />
      <Credibility />
      <Process />
      <Calculator />
      <Faq />
    </>
  );
}
