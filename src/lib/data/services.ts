export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  features: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "emergency-hvac",
    title: "Emergency HVAC Repair NYC",
    shortDescription:
      "24/7 emergency heating and cooling in New York City. No heat, AC failure or system breakdown — we respond fast across all boroughs.",
    description:
      "When your HVAC system fails in New York, comfort and safety are on the line — especially during freezing winters and humid summers. Our licensed HVAC technicians are available 24 hours a day across Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island and Westchester. From no heat emergencies and frozen coils to complete system shutdowns, we diagnose and restore your heating or cooling quickly with transparent NYC pricing.",
    keywords: [
      "emergency HVAC NYC",
      "24 hour HVAC repair New York",
      "emergency heating repair NYC",
      "emergency AC repair NYC",
    ],
    features: [
      "Available 24/7 across NYC & metro NY",
      "Average 60-minute response in NYC",
      "NYC-licensed & insured HVAC techs",
      "Upfront pricing before work begins",
    ],
    faqs: [
      {
        question: "How quickly can an emergency HVAC technician arrive in NYC?",
        answer:
          "In Manhattan, Brooklyn and Queens we aim to reach you within 60 minutes. The Bronx, Staten Island, Long Island and Westchester typically within 60–90 minutes depending on traffic and location.",
      },
      {
        question: "What counts as an HVAC emergency in New York?",
        answer:
          "No heat when outdoor temps are below 55°F, complete AC failure during heat advisories, gas smell from a furnace, carbon monoxide alarms, or a system making loud grinding or burning smells all qualify as emergencies requiring immediate service.",
      },
    ],
  },
  {
    slug: "ac-repair",
    title: "AC Repair & Installation NYC",
    shortDescription:
      "Expert air conditioning repair and installation in New York. Window units, central AC, mini-splits and rooftop systems.",
    description:
      "New York summers demand reliable cooling. Our licensed HVAC technicians repair and install all AC types common in NYC — window units, through-wall systems, central air, ductless mini-splits and rooftop condensers. We offer same-day AC repairs, refrigerant recharge, compressor replacement and honest advice on repair vs replacement for your building type.",
    keywords: [
      "AC repair NYC",
      "air conditioning repair near me",
      "AC installation New York",
      "central air repair NYC",
    ],
    features: [
      "All AC types — central, mini-split, window",
      "Same-day appointments in NYC",
      "Energy-efficient upgrades available",
      "1-year guarantee on repairs",
    ],
    faqs: [
      {
        question: "How much does AC repair cost in NYC?",
        answer:
          "NYC AC repairs typically range from $150–$400 for minor issues like capacitor or contactor replacement. Compressor or coil replacements run $800–$2,500+. We provide a written quote after diagnosis.",
      },
      {
        question: "Should I repair or replace my AC unit?",
        answer:
          "If your unit is over 12 years old and repair costs exceed 50% of a new system, replacement is often more economical — especially with NYC Con Edison rebates on high-efficiency equipment.",
      },
    ],
  },
  {
    slug: "furnace-repair",
    title: "Furnace & Boiler Repair NYC",
    shortDescription:
      "Furnace, boiler and radiator repair in New York. Gas, oil and steam heat systems for apartments and homes.",
    description:
      "No heat in a NYC winter is an emergency. Our licensed technicians repair furnaces, boilers, steam radiators and hot-water baseboard systems found throughout New York buildings. From pilot light issues and thermostat failures to heat exchanger problems and boiler pressure issues, we restore warmth safely and efficiently.",
    keywords: [
      "furnace repair NYC",
      "boiler repair New York",
      "no heat repair NYC",
      "steam radiator repair NYC",
    ],
    features: [
      "Gas, oil and steam systems",
      "Boiler and furnace specialists",
      "Carbon monoxide safety checks",
      "Emergency no-heat response",
    ],
    faqs: [
      {
        question: "Why is my furnace not heating in NYC?",
        answer:
          "Common causes include a tripped breaker, faulty thermostat, dirty filter, pilot light out, or a failed ignitor. In NYC co-ops, the issue may be building-wide — check with your super first.",
      },
      {
        question: "How often should I service my furnace in NYC?",
        answer:
          "Annual maintenance before heating season (September–October) is recommended. NYC landlords are legally required to provide heat from October 1 through May 31.",
      },
    ],
  },
  {
    slug: "heat-pump-services",
    title: "Heat Pump Services NYC",
    shortDescription:
      "Heat pump installation, repair and maintenance in New York. Efficient heating and cooling for NYC homes and apartments.",
    description:
      "Heat pumps offer efficient year-round comfort — ideal for NYC's variable climate. Our technicians install, repair and maintain air-source and ductless heat pump systems. We handle refrigerant issues, defrost problems, compressor failures and full system replacements with Con Edison rebate guidance.",
    keywords: [
      "heat pump repair NYC",
      "heat pump installation New York",
      "ductless heat pump NYC",
      "mini split heat pump NYC",
    ],
    features: [
      "Ductless and central heat pumps",
      "Con Edison rebate assistance",
      "Year-round heating & cooling",
      "Energy efficiency assessments",
    ],
    faqs: [
      {
        question: "Do heat pumps work well in NYC winters?",
        answer:
          "Modern cold-climate heat pumps perform efficiently down to -13°F. For NYC's climate, they're an excellent choice — especially ductless mini-splits for apartments without ductwork.",
      },
      {
        question: "Heat pump vs furnace in NYC — which is better?",
        answer:
          "Heat pumps are more energy-efficient for moderate heating and provide AC too. Furnaces may suit very old buildings with existing ductwork. We assess your building and recommend the best option.",
      },
    ],
  },
  {
    slug: "duct-cleaning",
    title: "Duct Cleaning NYC",
    shortDescription:
      "Professional air duct cleaning in New York. Remove dust, allergens and mold from HVAC ductwork in homes and commercial buildings.",
    description:
      "Dirty ducts reduce air quality and HVAC efficiency — a real concern in NYC's older buildings with decades of accumulated dust. Our certified technicians use HEPA vacuums and rotary brush systems to clean supply and return ducts, registers and main trunk lines. Ideal before seasonal HVAC tune-ups or after renovation work.",
    keywords: [
      "duct cleaning NYC",
      "air duct cleaning New York",
      "HVAC duct cleaning near me",
      "dryer vent cleaning NYC",
    ],
    features: [
      "HEPA-filtered equipment",
      "Before/after camera inspection",
      "Residential and commercial",
      "Improves air quality & efficiency",
    ],
    faqs: [
      {
        question: "How often should ducts be cleaned in NYC?",
        answer:
          "Every 3–5 years for most homes. NYC apartments with shared duct systems or post-renovation dust may need cleaning sooner. Allergy sufferers often benefit from every 2–3 years.",
      },
      {
        question: "Does duct cleaning really help?",
        answer:
          "Yes — it removes accumulated dust, pet dander and allergens, improves airflow, and can reduce HVAC strain. Studies show cleaner ducts can improve system efficiency by 10–20%.",
      },
    ],
  },
  {
    slug: "hvac-maintenance",
    title: "HVAC Maintenance NYC",
    shortDescription:
      "Seasonal HVAC tune-ups in New York. Prevent breakdowns, extend equipment life and lower energy bills.",
    description:
      "Regular HVAC maintenance prevents costly emergency repairs and keeps your system running efficiently through NYC's extreme seasons. Our maintenance plans include filter replacement, coil cleaning, refrigerant checks, electrical inspection, thermostat calibration and safety testing for furnaces and boilers.",
    keywords: [
      "HVAC maintenance NYC",
      "AC tune up New York",
      "furnace maintenance NYC",
      "HVAC service plan NYC",
    ],
    features: [
      "Spring AC & fall heating tune-ups",
      "Priority emergency scheduling",
      "Detailed inspection reports",
      "Discounted repair rates for members",
    ],
    faqs: [
      {
        question: "What's included in an HVAC tune-up?",
        answer:
          "Filter check/replacement, coil cleaning, refrigerant level check, electrical connections, thermostat test, drain line clearing, and safety inspection for heating components.",
      },
      {
        question: "When should I schedule HVAC maintenance in NYC?",
        answer:
          "Schedule AC maintenance in April–May before summer demand. Schedule heating maintenance in September–October before NYC's legal heat season begins October 1.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
