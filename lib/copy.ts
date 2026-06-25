// Central source of marketing copy. Future pages reuse from here.

export const brand = {
  name: "FaradayBESS",
  tagline: "Energy audit first. Battery storage where it makes sense.",
  altTaglines: [
    "Control the peak. Optimize the future.",
    "The intelligent energy layer for Malaysian C&I.",
    "Data first. Engineering second. Capex last.",
    "Stop paying for unmanaged peaks.",
  ],
  shortBoilerplate:
    "FaradayBESS is a Malaysian C&I energy optimization company helping businesses audit energy usage, control TNB Maximum Demand charges, and deploy Battery Energy Storage Systems where they create measurable savings.",
  primaryCta: "Check My MD Savings Potential",
  secondaryCta: "Analyze My Electricity Bill",
};

export const nav = [
  { label: "Solutions", href: "#approach" },
  { label: "Industries", href: "#industries" },
  { label: "Peak Shaving", href: "#peak-shaving" },
  { label: "About", href: "#opening" },
];

export const hero = {
  headline: ["Cut TNB Maximum Demand charges with", "intelligent BESS peak shaving."],
  subheadline:
    "FaradayBESS helps Malaysian commercial and industrial customers audit energy usage, identify controllable tariff costs, and deploy Battery Energy Storage Systems where they create measurable savings.",
  primaryCta: "Check My MD Savings Potential",
  secondaryCta: "Analyze My Electricity Bill",
  supporting: "Energy audit first. Battery storage where it makes commercial sense.",
  stats: [
    { value: "Audit", label: "Bill & load profile first" },
    { value: "MD", label: "Maximum Demand targeted" },
    { value: "Turnkey", label: "Design to commissioning" },
  ],
};

export const opening = {
  eyebrow: "The future of energy is control",
  heading:
    "The next generation of businesses will not just consume electricity. They will control it.",
  body: [
    "For many commercial and industrial customers, electricity cost is no longer just about how much energy you use. It is also about when you use it, how high your demand spikes, and how intelligently your facility responds to peak loads.",
    "FaradayBESS helps businesses move from passive electricity consumption to active energy control. We start with your TNB bill, tariff category, load profile, operating pattern, and Maximum Demand behavior.",
  ],
  punchline: ["We do not start by selling batteries.", "We start by finding the energy opportunity."],
};

export const billClue = {
  eyebrow: "Your bill is the first diagnostic",
  heading: "Your TNB bill already shows the first clue.",
  body: "Your electricity bill may include different cost drivers. FaradayBESS helps identify which parts of your bill are controllable before recommending a solution.",
  items: [
    "Tariff category",
    "Maximum Demand charges",
    "Monthly kWh consumption",
    "Peak & off-peak usage",
    "Load factor",
    "Power factor charges",
    "Monthly demand trend",
    "Solar import / export pattern",
    "Potential for peak shaving",
    "Suitability for optimization or BESS",
  ],
  question:
    "Is your electricity cost problem best solved by optimization, BESS, solar, tariff review, or a combination?",
};

export const problem = {
  eyebrow: "The problem",
  heading: "Your peak demand may be quietly increasing your electricity bill.",
  body: "A factory, warehouse, mall, hotel, or commercial building may only hit its highest power demand for a short period. But that short spike can still drive your monthly Maximum Demand charges.",
  drivers: [
    "Production start-up",
    "Chiller & compressor loads",
    "Motors, pumps & heavy equipment",
    "Cold room & refrigeration demand",
    "Shift changes",
    "Simultaneous equipment usage",
    "Solar generation mismatch",
    "Uncontrolled operational peaks",
  ],
  punchline:
    "Without visibility, these peaks become a recurring cost. With the right audit and optimization strategy, they become controllable.",
};

export const approach = {
  eyebrow: "What FaradayBESS does",
  heading: "Energy audit first. Optimization second. BESS only where it creates value.",
  steps: [
    {
      n: "01",
      title: "Audit the energy usage",
      body: "We review your electricity bill, tariff structure, demand charges, operating profile, and major energy-consuming loads.",
    },
    {
      n: "02",
      title: "Identify the peak demand problem",
      body: "We analyze when demand spikes happen, what drives them, and whether they are recurring, avoidable, or suitable for battery peak shaving.",
    },
    {
      n: "03",
      title: "Optimize before capex",
      body: "We recommend practical actions to improve energy usage before committing to major investment.",
    },
    {
      n: "04",
      title: "Size BESS on real demand",
      body: "If battery storage makes sense, we size the system around your actual load profile, tariff structure, and savings objective.",
    },
    {
      n: "05",
      title: "Deploy and optimize",
      body: "We support turnkey BESS deployment, monitoring, and continuous performance improvement.",
    },
  ],
  punchline: ["Data first.", "Engineering second.", "Capex last."],
};

export const peakShaving = {
  eyebrow: "Peak shaving",
  heading: "Cut MD charges by controlling demand spikes.",
  body: "When your facility demand approaches a costly peak, the battery discharges power to reduce the amount drawn from the grid. Instead of hitting a new demand peak, the battery steps in to support the load.",
  benefits: [
    "Lower Maximum Demand charges",
    "Better electricity cost control",
    "Reduced impact from short spikes",
    "Smoother load profile",
    "Improved solar self-consumption",
    "Stronger energy flexibility",
  ],
  punchline: ["Peak demand should not control your electricity bill.", "Your business should control peak demand."],
};

export const notEvery = {
  eyebrow: "An honest position",
  heading: "Not every facility needs a battery. Every facility needs to understand its energy profile.",
  body: "Some sites reduce cost through operational changes, load scheduling, equipment optimization, power factor improvement, or tariff review. Some sites are strong candidates for BESS peak shaving. We help you identify the right path before committing capital.",
  pillars: ["No generic proposal.", "No oversized battery.", "No battery without diagnosis."],
};

export const personas = {
  eyebrow: "Built for business owners. Credible for energy teams.",
  heading: "Different customers ask different questions. FaradayBESS answers all of them.",
  cards: [
    {
      role: "SME business owners",
      body: "We translate electricity bills into clear savings opportunities.",
    },
    {
      role: "Plant & facility managers",
      body: "We analyze the equipment, operating patterns, and site constraints that create demand peaks.",
    },
    {
      role: "Energy & sustainability managers",
      body: "We support data-led optimization, monitoring, and BESS feasibility.",
    },
    {
      role: "CFOs & procurement teams",
      body: "We build the commercial case before recommending capex.",
    },
  ],
};

export const strategy = {
  eyebrow: "Where BESS fits",
  heading: "Solar reduces energy consumption. BESS controls demand timing.",
  body: "Malaysia's energy market is moving beyond one-size-fits-all solutions. FaradayBESS helps customers understand where BESS fits in their broader energy strategy — and whether it should come before, after, or together with other energy initiatives.",
  columns: [
    {
      title: "Solar",
      role: "Reduces grid energy consumption",
      points: ["Lowers kWh drawn from grid", "Generation follows the sun", "Profile may miss your peak"],
    },
    {
      title: "BESS",
      role: "Controls when power is drawn",
      points: ["Shaves Maximum Demand peaks", "Discharges on your schedule", "Improves solar self-consumption"],
      highlight: true,
    },
    {
      title: "Optimization",
      role: "Removes waste before capex",
      points: ["Load scheduling & power factor", "Tariff review", "Lowest-cost first move"],
    },
  ],
};

export const industries = {
  eyebrow: "Built for Malaysia's C&I sector",
  heading: "Designed for facilities where energy cost affects profitability.",
  items: [
    "Manufacturing plants",
    "Food & beverage",
    "Cold storage & logistics",
    "Plastic & rubber",
    "Metal processing",
    "Warehouses & distribution",
    "Shopping malls",
    "Hotels",
    "Office buildings",
    "Industrial parks",
  ],
  punchline:
    "If your TNB bill includes Maximum Demand charges, FaradayBESS helps you identify how much of that peak can be controlled — and whether BESS can reduce it profitably.",
};

export const whyNow = {
  eyebrow: "Why now",
  heading: "Malaysia's energy future will reward businesses that manage demand intelligently.",
  body: "Many facilities still manage electricity passively: consume, receive bill, pay, repeat. FaradayBESS helps businesses move from passive energy consumption to active energy control.",
  punchline: "The next industrial advantage is energy intelligence.",
};

export const finalCta = {
  eyebrow: "Start with your bill",
  heading: "Find out if your facility is suitable for BESS.",
  body: "FaradayBESS will review your Maximum Demand charges and estimate whether energy optimization or battery storage can reduce your cost.",
  supporting: "No hard selling. No oversized battery. Just a practical view of your energy savings opportunity.",
  facilityTypes: [
    "Manufacturing",
    "Food & Beverage",
    "Cold storage / Logistics",
    "Shopping mall",
    "Hotel",
    "Office building",
    "Other",
  ],
  states: [
    "Selangor",
    "Kuala Lumpur",
    "Johor",
    "Penang",
    "Perak",
    "Negeri Sembilan",
    "Melaka",
    "Pahang",
    "Kedah",
    "Other",
  ],
};
