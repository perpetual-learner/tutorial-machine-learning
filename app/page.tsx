import Hero from "@/components/hero/Hero";
import OpeningStatement from "@/components/sections/OpeningStatement";
import BillClue from "@/components/sections/BillClue";
import Problem from "@/components/sections/Problem";
import Approach from "@/components/sections/Approach";
import PeakShaving from "@/components/sections/PeakShaving";
import NotEveryFacility from "@/components/sections/NotEveryFacility";
import Personas from "@/components/sections/Personas";
import EnergyStrategy from "@/components/sections/EnergyStrategy";
import Industries from "@/components/sections/Industries";
import WhyNow from "@/components/sections/WhyNow";
import ContactForm from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <>
      <Hero />
      <OpeningStatement />
      <BillClue />
      <Problem />
      <Approach />
      <PeakShaving />
      <NotEveryFacility />
      <Personas />
      <EnergyStrategy />
      <Industries />
      <WhyNow />
      <ContactForm />
    </>
  );
}
