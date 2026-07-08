// Source of truth for all site copy. Structure, meta titles, H1/H2s and keyword
// clusters follow the SEO/content strategy doc exactly; body sentences are
// tightened for confidence per the rebuild brief (§6). No invented figures —
// anything needing a real number carries a [[CONFIRM: …]] placeholder.

export const brand = {
  name: "FaradayBESS",
  promise: "Reduce peak demand. Lower electricity bills. Install BESS with confidence.",
  boilerplate:
    "FaradayBESS provides turnkey battery energy storage systems for commercial and industrial businesses in Peninsular Malaysia — energy audit, BESS sizing, supply, installation and commissioning under one team.",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

// ── Homepage ──────────────────────────────────────────────────────────────

export const homeMeta = {
  title: "Reduce TNB Maximum Demand Charges with BESS | FaradayBESS Malaysia",
  description:
    "FaradayBESS provides turnkey battery energy storage systems for C&I businesses in Peninsular Malaysia to reduce TNB maximum demand charges and lower electricity bills.",
};

export const hero = {
  h1: "Reduce TNB maximum demand charges with battery storage",
  h1Lines: ["Reduce TNB maximum", "demand charges with", "battery storage"],
  sub: "FaradayBESS designs, installs and commissions battery energy storage systems for factories, warehouses and commercial facilities in Peninsular Malaysia — sized from your actual load profile, engineered for safe operation.",
  primaryCta: "Estimate your MD savings",
  secondaryCta: "Upload your TNB bill",
  supports: [
    "Energy audit-led BESS sizing",
    "Supply, installation and commissioning",
    "Standalone and solar-integrated BESS",
    "Built for C&I sites in Peninsular Malaysia",
  ],
};

export const problem = {
  h2: "Your peak demand may be costing more than you think",
  body: [
    "For commercial and industrial businesses, electricity cost is not driven by consumption alone. A major share of the bill comes from maximum demand charges — the highest power your site draws during peak periods, billed per kilowatt, every month.",
    "A battery energy storage system discharges stored energy at exactly those moments, holding your metered peak down. Correctly sized and commissioned, BESS reduces maximum demand charges and stabilizes your electricity cost profile.",
    "FaradayBESS starts with your actual load profile and TNB bill: when your demand peaks, how long the peaks last, and whether battery storage will reduce your bill safely and economically.",
  ],
};

export const segments = {
  h2: "Built for commercial and industrial sites in Peninsular Malaysia",
  intro:
    "FaradayBESS serves C&I customers with high electricity usage, recurring demand spikes or operational exposure to rising energy costs.",
  items: [
    {
      title: "Manufacturing and industrial production",
      body: "Factories where machinery, motors, compressors, ovens, chillers and production lines create recurring demand peaks.",
      examples:
        "F&B manufacturing, plastics, metal processing, packaging, rubber products, electronics assembly, automotive parts, light industrial plants.",
    },
    {
      title: "Cold chain and temperature-controlled facilities",
      body: "Facilities where refrigeration, compressors and cooling systems create high, recurring demand loads.",
      examples:
        "Cold storage, chilled warehouses, frozen food facilities, pharmaceutical storage, temperature-controlled logistics.",
    },
    {
      title: "Logistics and warehousing",
      body: "Warehouses and distribution centres with fluctuating demand from HVAC, material handling, charging equipment and operational peaks.",
      examples:
        "Fulfilment centres, distribution warehouses, 3PL facilities, industrial storage sites.",
    },
    {
      title: "Commercial buildings and facilities",
      body: "Commercial properties with high daytime energy use, air-conditioning demand and peak-load exposure.",
      examples:
        "Malls, offices, hotels, private healthcare, education buildings, mixed-use commercial assets.",
    },
    {
      title: "Industrial parks and multi-site operators",
      body: "Asset owners and operators managing multiple facilities, tenant loads or shared electrical infrastructure.",
      examples:
        "Industrial parks, multi-tenant factories, business parks, portfolio owners with several C&I sites.",
    },
  ],
};

export const whatWeDo = {
  h2: "From energy audit to commissioning — one turnkey BESS partner",
  body: "FaradayBESS is a full turnkey provider for commercial and industrial battery energy storage. We do not sell battery equipment and walk away. We assess your site, size the system, supply the battery, manage installation and commission it for real operating conditions.",
  bullets: [
    "Energy audit and TNB bill review",
    "Load profile analysis and peak demand assessment",
    "BESS sizing and technical design",
    "Battery system supply",
    "Electrical installation and system integration",
    "Testing and commissioning",
    "Monitoring, maintenance and performance review",
    "Standalone BESS and solar-integrated BESS where it improves your economics",
  ],
};

export const credibility = {
  h2: "Designed with safety, compliance and site integration in mind",
  body: [
    "A BESS project is not a battery purchase. It is an engineering project: the system must integrate with your electrical infrastructure safely, pass proper testing, and run under the right controls for years.",
    "FaradayBESS designs every project around Malaysian compliance and safety requirements — site conditions, electrical integration, battery placement, fire safety considerations, operating procedures and long-term maintainability.",
    "Technically sound. Commercially useful. Operable by your own team.",
  ],
};

export const process = {
  h2: "How we help you reduce maximum demand",
  steps: [
    {
      title: "Review your TNB bill",
      body: "We review your electricity bill, maximum demand pattern and tariff information to locate the savings opportunity.",
    },
    {
      title: "Analyze your load profile",
      body: "We establish when your peak demand occurs, how long it lasts, and whether a battery can shave it effectively.",
    },
    {
      title: "Size the BESS",
      body: "We specify a fit-for-purpose system from your operating profile, site constraints, safety needs and commercial objectives.",
    },
    {
      title: "Install and commission",
      body: "We supply, install, integrate, test and commission the BESS so it operates safely with your site's electrical system.",
    },
    {
      title: "Monitor and optimize",
      body: "We review system performance and sharpen peak-shaving results over time.",
    },
  ],
};

export const homeCta = {
  h2: "Estimate your maximum demand savings",
  body: "Not sure whether BESS is right for your site? Start with your TNB bill. Send us your basic site information — FaradayBESS will review your maximum demand profile and estimate whether battery storage can reduce your electricity cost.",
  cta: "Estimate my MD savings",
};

export const faqs = {
  h2: "Frequently asked questions",
  items: [
    {
      q: "What is BESS?",
      a: "BESS stands for Battery Energy Storage System. For commercial and industrial sites, it stores electricity and discharges it when demand is high, reducing peak load and supporting lower electricity costs.",
    },
    {
      q: "Can BESS reduce TNB maximum demand charges?",
      a: "Yes — if your site has demand peaks that stored energy can shave. The savings potential depends on your load profile, tariff category, operating hours and battery sizing.",
    },
    {
      q: "Do I need solar before installing BESS?",
      a: "No. BESS installs as a standalone system or integrated with solar. FaradayBESS supports both, and recommends solar integration only where it improves your economics.",
    },
    {
      q: "What type of businesses can use BESS?",
      a: "Factories, warehouses, cold storage facilities, commercial buildings and industrial parks with high or recurring peak demand.",
    },
    {
      q: "How does FaradayBESS size the battery?",
      a: "We start from your TNB bill and load profile, then assess your peak demand pattern, peak duration, operating schedule and site requirements before recommending a battery size.",
    },
    {
      q: "Does FaradayBESS supply and install the battery?",
      a: "Yes. FaradayBESS provides turnkey services: energy audit, BESS sizing, battery supply, installation, commissioning and system integration.",
    },
    {
      q: "Is BESS safe for commercial and industrial sites?",
      a: "BESS deploys safely when it is properly designed, installed, commissioned and maintained. FaradayBESS designs every project around Malaysian compliance and safety requirements.",
    },
    {
      q: "How do I start?",
      a: "Submit your site details and upload your TNB bill if available. FaradayBESS will review your maximum demand profile and estimate whether battery storage suits your site.",
    },
  ],
};

// ── Services page ─────────────────────────────────────────────────────────

export const servicesMeta = {
  title: "BESS Services Malaysia | Energy Audit, Installation & Commissioning",
  description:
    "FaradayBESS provides C&I BESS services in Peninsular Malaysia, including energy audits, battery sizing, supply, installation, commissioning and system integration.",
};

export const servicesPage = {
  h1: "C&I BESS services for Malaysian businesses",
  intro: [
    "FaradayBESS provides end-to-end battery energy storage services for commercial and industrial sites in Peninsular Malaysia.",
    "Every engagement starts with your electricity bill and site load profile. From there we assess whether battery storage can reduce your maximum demand charges, size the right system, supply the battery, manage installation and commission the solution safely.",
    "We support standalone BESS and solar-integrated BESS where it improves your economics.",
  ],
  services: [
    {
      h2: "Energy audit and maximum demand assessment",
      body: "Before recommending a battery, we establish how your site uses electricity. We review your TNB bill, demand charges, tariff category and operating pattern to determine whether your site has a peak-demand problem BESS can solve.",
      includes: [
        "TNB bill review",
        "Maximum demand assessment",
        "Tariff and billing component review",
        "Load pattern discussion",
        "Initial savings opportunity screening",
      ],
    },
    {
      h2: "Battery sizing based on your actual load profile",
      body: "Oversizing a battery wastes capital. Undersizing it caps your savings. FaradayBESS sizes your BESS from your actual demand profile, peak duration, operating schedule and site constraints — practical, safe and commercially sensible.",
      includes: [
        "Load profile analysis",
        "Battery power and energy sizing",
        "Site layout considerations",
        "Operating strategy and dispatch logic",
        "Safety and maintainability considerations",
        "Standalone or solar-integrated configuration review",
      ],
    },
    {
      h2: "Fit-for-purpose battery system supply",
      body: "FaradayBESS selects battery systems for your site load profile, safety requirements, integration needs and commercial return. We stay flexible on technology partners so the recommendation fits your project — not a fixed equipment package.",
      includes: [
        "Battery system selection",
        "BMS and EMS integration considerations",
        "Power conversion system review",
        "Electrical interface planning",
        "Site-specific equipment configuration",
        "Vendor and warranty coordination",
      ],
    },
    {
      h2: "BESS installation and commissioning in Malaysia",
      body: "A battery storage system delivers reliable peak demand reduction only when it is installed and commissioned properly. FaradayBESS manages installation, testing and commissioning with safety, compliance and your site operations in mind.",
      includes: [
        "Electrical installation coordination",
        "Battery placement and site readiness review",
        "System integration with existing electrical infrastructure",
        "Testing and commissioning",
        "Operating procedure handover",
        "Post-commissioning performance review",
      ],
    },
    {
      h2: "Monitor, review and improve your BESS performance",
      body: "After commissioning, performance gets reviewed against real site conditions. FaradayBESS helps you monitor the system, verify demand-reduction results and improve operating logic where needed.",
      includes: [
        "Demand profile monitoring",
        "Battery operation review",
        "Peak shaving performance review",
        "Maintenance planning",
        "System health checks",
        "Continuous optimization support",
      ],
    },
  ],
};

// ── About page ────────────────────────────────────────────────────────────

export const aboutMeta = {
  title: "About FaradayBESS | C&I Battery Storage Specialist Malaysia",
  description:
    "FaradayBESS is a Peninsular Malaysia-focused C&I battery energy storage provider helping businesses reduce maximum demand charges through turnkey BESS solutions.",
};

export const aboutPage = {
  h1: "About FaradayBESS",
  opening: [
    "FaradayBESS was built for one purpose: helping Malaysian commercial and industrial businesses reduce electricity costs through practical, safe and properly engineered battery energy storage systems.",
    "We focus on behind-the-meter BESS for C&I sites in Peninsular Malaysia. Our work starts with your TNB bill and energy usage profile, then moves through battery sizing, supply, installation, commissioning and long-term performance support.",
    "We are BESS-first, not solar-first. Our recommendations are driven by your load profile, maximum demand exposure and site requirements — never by a one-size-fits-all equipment package.",
  ],
  approach: {
    h2: "Our approach",
    body: [
      "Battery storage should be explained clearly and installed properly.",
      "Most businesses know their electricity bills are rising but can't yet tell whether BESS suits their site. FaradayBESS closes that gap: energy audit-led consulting, followed by disciplined project delivery.",
    ],
    points: [
      "Whether maximum demand reduction is possible",
      "What size of battery is required",
      "How the system should be integrated",
      "Which safety and compliance considerations matter",
      "How the BESS should be operated after commissioning",
    ],
  },
  why: {
    h2: "Why FaradayBESS",
    body: "FaradayBESS exists for business owners, facility managers, finance teams and engineering teams who want a straight answer to one question:",
    question: "Can battery storage reduce my electricity bill safely and practically?",
    close: "Our job is to make that answer clear before you invest.",
  },
};

// ── Blog ──────────────────────────────────────────────────────────────────

export const blogMeta = {
  title: "BESS Malaysia Blog | TNB Maximum Demand & Battery Storage Insights",
  description:
    "Read FaradayBESS insights on C&I battery storage, TNB maximum demand charges, BESS installation, commissioning, safety and energy cost reduction in Malaysia.",
};

export const blogPage = {
  h1: "Battery storage insights for Malaysian businesses",
  intro:
    "The FaradayBESS blog helps Malaysian business owners, facility managers, engineers and finance teams understand how battery energy storage systems reduce electricity costs, manage peak demand and support safer energy operations.",
  categories: [
    {
      title: "TNB maximum demand and electricity bill education",
      blurb: "Understand the charges that drive your bill — and which of them a battery can control.",
      upcoming: [
        "What is TNB maximum demand and why does it matter for C&I customers?",
        "How battery storage can reduce maximum demand charges",
        "How to read your TNB bill before considering BESS",
        "Maximum demand vs energy consumption: what Malaysian businesses need to know",
      ],
    },
    {
      title: "BESS sizing and economics",
      blurb: "Savings potential, sizing method and site-specific economics — before any sales conversation.",
      upcoming: [
        "How to size a battery energy storage system for a factory",
        "What data is needed to estimate BESS savings?",
        "Why battery sizing should start with load profile, not battery price",
        "When does BESS make sense for Malaysian businesses?",
      ],
    },
    {
      title: "BESS installation and commissioning",
      blurb: "What actually happens between purchase order and a commissioned, operating system.",
      upcoming: [
        "What happens during a BESS installation project?",
        "BESS commissioning checklist for commercial and industrial sites",
        "Why BESS is not just a battery purchase",
        "How BESS integrates with existing electrical systems",
      ],
    },
    {
      title: "Safety and compliance",
      blurb: "Fire safety, placement, commissioning discipline and Malaysian requirements.",
      upcoming: [
        "BESS safety considerations for Malaysian commercial and industrial sites",
        "Fire safety considerations for battery energy storage systems",
        "Why proper commissioning matters for BESS safety",
        "How to prepare your site for a battery energy storage project",
      ],
    },
    {
      title: "Battery storage by industry",
      blurb: "Sector-specific guides: factories, cold storage, warehouses, commercial buildings, industrial parks.",
      upcoming: [
        "Battery storage for factories in Malaysia",
        "Battery storage for cold storage facilities in Malaysia",
        "Battery storage for warehouses and logistics facilities",
        "Battery storage for commercial buildings in Malaysia",
      ],
    },
  ],
};

// ── Contact page ──────────────────────────────────────────────────────────

export const contactMeta = {
  title: "Estimate Your BESS Savings | Contact FaradayBESS Malaysia",
  description:
    "Contact FaradayBESS to estimate your TNB maximum demand savings. Upload your TNB bill and get a practical BESS assessment for your C&I site.",
};

export const contactPage = {
  h1: "Estimate your maximum demand savings",
  opening: [
    "Want to know whether battery storage can reduce your electricity bill?",
    "Send us your site information and, if available, upload your latest TNB bill. FaradayBESS will review your maximum demand profile and assess whether BESS is suitable for your facility.",
  ],
  cta: "Request my MD savings estimate",
  supporting:
    "Your TNB bill shows us your maximum demand pattern, tariff category and potential BESS opportunity. No bill ready? Submit your details anyway — our team will guide you on the next step.",
  industries: [
    "Manufacturing",
    "Cold chain / temperature-controlled",
    "Logistics & warehousing",
    "Commercial building",
    "Industrial park / multi-site",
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
    "Kelantan",
    "Terengganu",
    "Perlis",
    "Putrajaya",
  ],
  billRanges: [
    "Below RM20,000 / month",
    "RM20,000 – RM50,000 / month",
    "RM50,000 – RM100,000 / month",
    "RM100,000 – RM300,000 / month",
    "Above RM300,000 / month",
  ],
};

// ── Careers page ──────────────────────────────────────────────────────────

export const careersMeta = {
  title: "Careers at FaradayBESS | Build Malaysia's C&I Battery Storage Future",
  description:
    "Explore future career opportunities at FaradayBESS, a Peninsular Malaysia-focused C&I battery energy storage company.",
};

export const careersPage = {
  h1: "Careers at FaradayBESS",
  body: [
    "FaradayBESS is building a team to help commercial and industrial businesses in Malaysia reduce electricity costs through safe, practical and well-engineered battery energy storage systems.",
    "More career opportunities will be announced soon.",
  ],
};

// ── Footer ────────────────────────────────────────────────────────────────

export const footer = {
  // §7 of the brief: neutral present-tense descriptions only until each
  // registration/listing status is confirmed. No badges, no claim of status.
  compliance:
    "Projects are designed around Malaysian electrical safety and compliance requirements.",
  legal: `© ${new Date().getFullYear()} FaradayBESS. All rights reserved.`,
};
