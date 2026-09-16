export type Location = {
  slug: string;
  city: string;
  region: string;
  description: string;
  keywords: string[];
  areas: string[];
  responseTime: string;
  buildingContext: string;
  highlights: string[];
  faqs: { question: string; answer: string }[];
};

export const locations: Location[] = [
  {
    slug: "new-york",
    city: "New York City",
    region: "New York",
    description:
      "Looking for trusted HVAC service in New York City? Our licensed and insured heating and cooling technicians cover all five boroughs with fast 24/7 emergency response. From no-heat emergencies and AC failures to furnace repairs, heat pump installation and duct cleaning — we serve homeowners, renters and property managers across NYC.",
    keywords: [
      "HVAC in New York City",
      "emergency HVAC NYC",
      "NYC HVAC near me",
      "24 hour HVAC New York",
    ],
    areas: [
      "Manhattan",
      "Brooklyn",
      "Queens",
      "Bronx",
      "Staten Island",
      "Midtown",
      "Lower Manhattan",
      "Upper West Side",
    ],
    responseTime: "Within 60 minutes",
    buildingContext:
      "NYC's housing stock ranges from prewar walk-ups with steam radiators to modern high-rises with rooftop package units, so our citywide crews carry equipment for both boiler-based heat and ducted or ductless cooling on the same call sheet.",
    highlights: [
      "Familiar with co-op, condo and rental-building approval processes across all five boroughs",
      "Equipped for steam radiator systems as well as modern ducted and ductless equipment",
      "Coordinate directly with supers and building management for access",
      "NYC Local Law 84 and heat-law compliance guidance for property managers",
    ],
    faqs: [
      {
        question: "Do you charge different rates in different NYC boroughs?",
        answer:
          "Our published rates are citywide, though response times vary slightly by borough. Manhattan, Brooklyn and Queens typically see technicians within 60 minutes; the Bronx, Staten Island and the outer metro area may run 60–90 minutes depending on traffic.",
      },
      {
        question: "Can you work directly with my co-op or condo board?",
        answer:
          "Yes. We regularly handle certificate-of-insurance requests, freight elevator booking and building-management sign-off required by NYC co-op and condo boards before HVAC work begins.",
      },
    ],
  },
  {
    slug: "manhattan",
    city: "Manhattan",
    region: "New York, NY",
    description:
      "Emergency HVAC in Manhattan for apartments, condos, brownstones and commercial buildings. We handle no-heat calls, AC breakdowns, boiler failures, mini-split installation and duct cleaning across Midtown, the Upper East Side, Upper West Side, Harlem, Tribeca and the Financial District.",
    keywords: [
      "HVAC in Manhattan",
      "emergency HVAC Manhattan NYC",
      "Manhattan AC repair near me",
      "Midtown HVAC",
    ],
    areas: [
      "Midtown",
      "Upper East Side",
      "Upper West Side",
      "Harlem",
      "Tribeca",
      "Financial District",
      "Chelsea",
      "East Village",
      "SoHo",
      "Washington Heights",
    ],
    responseTime: "Within 45–60 minutes",
    buildingContext:
      "Manhattan's tight stairwells, freight-elevator scheduling and strict co-op board sign-off make access the biggest variable on most jobs — our technicians build appointment windows around building rules rather than showing up unannounced.",
    highlights: [
      "Experience booking freight elevators and loading docks for equipment delivery",
      "Certificate-of-insurance paperwork ready for co-op and condo management",
      "Ductless mini-split specialists for prewar walk-ups without existing ductwork",
      "Rooftop condenser service for high-rise buildings",
    ],
    faqs: [
      {
        question: "Do you need building management approval before starting work?",
        answer:
          "Most Manhattan co-ops and condos require a certificate of insurance and, for larger jobs, a scheduled freight elevator window. We handle that paperwork directly with your building's management office in advance.",
      },
      {
        question: "What's the best cooling option for a Manhattan apartment with no ductwork?",
        answer:
          "Ductless mini-splits are the most common solution in walk-ups and prewar buildings — no ceiling or wall demolition required, and each room gets independent temperature control.",
      },
    ],
  },
  {
    slug: "brooklyn",
    city: "Brooklyn",
    region: "New York, NY",
    description:
      "Local Brooklyn HVAC technicians for emergency heating and cooling, AC repair, furnace service, heat pumps and duct cleaning. We serve Williamsburg, Park Slope, Bushwick, Bay Ridge, Flatbush and neighborhoods across the borough with same-day availability.",
    keywords: [
      "HVAC in Brooklyn",
      "emergency HVAC Brooklyn",
      "Brooklyn AC repair near me",
      "Williamsburg HVAC",
    ],
    areas: [
      "Williamsburg",
      "Park Slope",
      "Bushwick",
      "Bay Ridge",
      "Flatbush",
      "Bedford-Stuyvesant",
      "Downtown Brooklyn",
      "Greenpoint",
      "Crown Heights",
      "Bensonhurst",
    ],
    responseTime: "Within 60 minutes",
    buildingContext:
      "Brooklyn's brownstones and row houses often run original boiler-and-radiator heat with ductwork added later for cooling, which means disconnected joints and airflow loss are common — we check the full run, not just the unit, before diagnosing a fix.",
    highlights: [
      "Brownstone and row-house boiler and radiator specialists",
      "Duct sealing for retrofitted central air in older row houses",
      "Ductless mini-split installs for railroad-style apartments",
      "Same-day appointments across North, Central and South Brooklyn",
    ],
    faqs: [
      {
        question: "Why is my Brooklyn brownstone unevenly heated?",
        answer:
          "Older brownstones frequently have retrofitted ductwork with disconnected joints or under-insulated runs between floors, which loses conditioned air before it reaches upper rooms. Duct sealing or a zoned mini-split system usually resolves it.",
      },
      {
        question: "Do you service radiator and boiler systems in Brooklyn row houses?",
        answer:
          "Yes — steam and hot-water radiator systems are common throughout Brooklyn's older housing stock, and our technicians handle bleeding, balancing valves and boiler repair on these systems regularly.",
      },
    ],
  },
  {
    slug: "queens",
    city: "Queens",
    region: "New York, NY",
    description:
      "Reliable HVAC services in Queens for single-family homes, co-ops and multi-family buildings. Emergency heating and cooling, AC repair, furnace maintenance and duct cleaning across Astoria, Flushing, Jamaica, Long Island City and Forest Hills.",
    keywords: [
      "HVAC in Queens",
      "emergency HVAC Queens NYC",
      "Queens AC repair near me",
      "Astoria HVAC",
    ],
    areas: [
      "Astoria",
      "Long Island City",
      "Flushing",
      "Jamaica",
      "Forest Hills",
      "Jackson Heights",
      "Bayside",
      "Rego Park",
      "Ridgewood",
      "Elmhurst",
    ],
    responseTime: "Within 60 minutes",
    buildingContext:
      "Queens has the widest mix of building types in the city — detached single-family homes in eastern neighborhoods, co-ops near the subway lines, and newer high-rises in Long Island City — so our estimates account for building type as much as square footage.",
    highlights: [
      "Central AC and forced-air service for single-family homes east of the borough",
      "Co-op HVAC coordination for buildings near major transit lines",
      "High-rise rooftop and PTAC unit service in Long Island City",
      "Same-day appointments across North, Central and South Queens",
    ],
    faqs: [
      {
        question: "Do you service PTAC units in Long Island City high-rises?",
        answer:
          "Yes — packaged terminal air conditioners (PTAC units) are standard in many LIC and Flushing high-rises, and we stock common replacement parts to avoid a second visit.",
      },
      {
        question: "Can you work with my Queens co-op's superintendent?",
        answer:
          "Yes, we coordinate scheduling and access directly with building superintendents for co-ops and multi-family properties across Queens.",
      },
    ],
  },
  {
    slug: "bronx",
    city: "Bronx",
    region: "New York, NY",
    description:
      "Professional HVAC technicians serving the Bronx with 24/7 emergency response. No heat, AC failures, boiler repair, furnace service and duct cleaning across Riverdale, Fordham, Pelham Bay, Morris Park and surrounding neighborhoods.",
    keywords: [
      "HVAC in the Bronx",
      "emergency HVAC Bronx NYC",
      "Bronx furnace repair near me",
      "Riverdale HVAC",
    ],
    areas: [
      "Riverdale",
      "Fordham",
      "Pelham Bay",
      "Morris Park",
      "Concourse",
      "Kingsbridge",
      "Parkchester",
      "Throgs Neck",
      "Mott Haven",
      "Co-op City",
    ],
    responseTime: "Within 60–75 minutes",
    buildingContext:
      "Multi-family buildings dominate much of the Bronx, including large complexes like Co-op City, where a single boiler often serves hundreds of units — heat complaints here are frequently building-wide rather than apartment-specific, so we check with building management before assuming a unit-level fault.",
    highlights: [
      "Large multi-family and complex boiler system experience (including Co-op City-scale buildings)",
      "Coordination with property management for building-wide heat outages",
      "Window and through-wall AC service for pre-war apartment buildings",
      "24/7 emergency no-heat response across all Bronx neighborhoods",
    ],
    faqs: [
      {
        question: "My whole building has no heat — is that different from a unit-specific issue?",
        answer:
          "In large Bronx complexes with a shared boiler, a building-wide outage is a property management issue, not something we can fix apartment-by-apartment. Report it to your super immediately and call 311; we can still assist management directly with boiler diagnostics.",
      },
      {
        question: "What AC options work best in Bronx pre-war buildings?",
        answer:
          "Window and through-wall units remain the most common option where central ductwork isn't available, though ductless mini-splits are an increasingly popular upgrade for better efficiency and quieter operation.",
      },
    ],
  },
  {
    slug: "staten-island",
    city: "Staten Island",
    region: "New York, NY",
    description:
      "Trusted Staten Island HVAC technicians for emergency heating and cooling, AC repair, furnace maintenance and duct cleaning. Fast local response across St. George, Tottenville, Great Kills, New Dorp and neighborhoods throughout the borough.",
    keywords: [
      "HVAC in Staten Island",
      "emergency HVAC Staten Island",
      "Staten Island AC repair near me",
    ],
    areas: [
      "St. George",
      "Tottenville",
      "Great Kills",
      "New Dorp",
      "Port Richmond",
      "West Brighton",
      "Annadale",
      "Eltingville",
    ],
    responseTime: "Within 75 minutes",
    buildingContext:
      "Staten Island is the most suburban of the five boroughs — mostly detached single-family homes with central AC and oil or gas furnaces — closer in character to Long Island housing than to Manhattan or Brooklyn.",
    highlights: [
      "Central AC and ducted furnace specialists for single-family homes",
      "Oil-to-gas furnace conversion guidance and installation",
      "Driveway and garage access — no freight elevators or building super coordination needed",
      "Same-day appointments across the North Shore, Mid-Island and South Shore",
    ],
    faqs: [
      {
        question: "Should I convert my oil furnace to gas on Staten Island?",
        answer:
          "Many Staten Island homes still run oil heat. Converting to gas typically lowers fuel costs and maintenance needs where gas service is already available on the block — we can assess your home's setup and estimate conversion cost.",
      },
      {
        question: "Do you install central AC in Staten Island homes without existing ductwork?",
        answer:
          "Yes — for homes without ducts we typically recommend a ducted high-velocity system or a multi-zone ductless mini-split, depending on the home's layout and budget.",
      },
    ],
  },
  {
    slug: "long-island",
    city: "Long Island",
    region: "New York",
    description:
      "HVAC services across Long Island including Nassau and Suffolk County. Emergency heating and cooling, AC installation, furnace repair, heat pumps and duct cleaning for homes and businesses in Hempstead, Garden City, Huntington, Babylon and nearby communities.",
    keywords: [
      "HVAC Long Island NY",
      "emergency HVAC Nassau County",
      "Long Island AC repair near me",
      "Suffolk County HVAC",
    ],
    areas: [
      "Hempstead",
      "Garden City",
      "Huntington",
      "Babylon",
      "Great Neck",
      "Massapequa",
      "Smithtown",
      "Commack",
      "Rockville Centre",
      "Freeport",
    ],
    responseTime: "Within 90 minutes",
    buildingContext:
      "Long Island's housing is predominantly detached single-family homes with central ducted systems, and the local utility is PSEG Long Island rather than Con Edison — so rebate programs and interconnection rules differ from NYC proper.",
    highlights: [
      "Central AC and forced-air furnace specialists for suburban single-family homes",
      "PSEG Long Island rebate guidance for qualifying heat pump and AC upgrades",
      "Oil-to-gas and oil-to-heat-pump conversion experience common in Nassau and Suffolk homes",
      "Coverage across Nassau and Suffolk County towns",
    ],
    faqs: [
      {
        question: "Does Con Edison cover HVAC rebates on Long Island?",
        answer:
          "No — most of Long Island is served by PSEG Long Island, not Con Edison, so rebate eligibility and amounts for high-efficiency HVAC upgrades follow PSEG Long Island's programs. We can check current rebate eligibility during your estimate.",
      },
      {
        question: "Is oil heat still common on Long Island?",
        answer:
          "Yes, especially in older Nassau and Suffolk County homes. We service existing oil furnaces and also handle conversions to gas or heat pump systems where it makes financial sense.",
      },
    ],
  },
  {
    slug: "westchester",
    city: "Westchester County",
    region: "New York",
    description:
      "Licensed HVAC technicians serving Westchester County with emergency heating and cooling, AC repair, furnace service, heat pump installation and duct cleaning. We cover Yonkers, White Plains, New Rochelle, Scarsdale, Mount Vernon and surrounding NY suburbs.",
    keywords: [
      "HVAC Westchester NY",
      "emergency HVAC Yonkers",
      "Westchester AC repair near me",
      "White Plains HVAC",
    ],
    areas: [
      "Yonkers",
      "White Plains",
      "New Rochelle",
      "Scarsdale",
      "Mount Vernon",
      "Rye",
      "Tarrytown",
      "Peekskill",
      "Port Chester",
      "Mamaroneck",
    ],
    responseTime: "Within 90 minutes",
    buildingContext:
      "Westchester County mixes older suburban homes near the Hudson with newer construction further inland, and utility service splits between Con Edison and NYSEG depending on the town — worth confirming before assuming rebate eligibility.",
    highlights: [
      "Central AC and heat pump service for suburban single-family homes",
      "Con Edison and NYSEG rebate guidance depending on your town's utility provider",
      "Oil-to-gas and oil-to-heat-pump conversion experience",
      "Coverage across the Hudson Valley towns of Westchester County",
    ],
    faqs: [
      {
        question: "Is my Westchester town served by Con Edison or NYSEG?",
        answer:
          "It depends on the town — some Westchester communities are served by Con Edison and others by NYSEG, and rebate programs differ between them. We confirm your utility and applicable rebates during the estimate.",
      },
      {
        question: "Do you install heat pumps in older Westchester homes?",
        answer:
          "Yes — cold-climate heat pumps work well in Westchester's climate and pair especially well with older homes being converted off oil heat, often qualifying for utility and NYSERDA rebates.",
      },
    ],
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return locations.map((l) => l.slug);
}
