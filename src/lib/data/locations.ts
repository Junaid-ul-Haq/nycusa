export type Location = {
  slug: string;
  city: string;
  region: string;
  description: string;
  keywords: string[];
  areas: string[];
  responseTime: string;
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
  },
];

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}

export function getAllLocationSlugs(): string[] {
  return locations.map((l) => l.slug);
}
