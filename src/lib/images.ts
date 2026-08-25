export const images = {
  hero: "https://images.unsplash.com/photo-1631545806606-099302870996?w=1200&q=80",
  heroCard:
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80",
  servicesBanner:
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80",
  locationsBanner:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  cta: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
  services: {
    "emergency-hvac":
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80",
    "ac-repair":
      "https://images.unsplash.com/photo-1631545806606-099302870996?w=600&q=80",
    "furnace-repair":
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    "heat-pump-services":
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=600&q=80",
    "duct-cleaning":
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80",
    "hvac-maintenance":
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80",
  },
  locations: {
    "new-york":
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    manhattan:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80",
    brooklyn:
      "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600&q=80",
    queens:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
    bronx:
      "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80",
    "staten-island":
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
    "long-island":
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80",
    westchester:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    default:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  posters: [
    {
      title: "24/7 Emergency HVAC",
      subtitle: "No heat or AC? We respond fast in NYC",
      href: "/services/emergency-hvac",
      image:
        "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&q=80",
    },
    {
      title: "AC Repair in Manhattan",
      subtitle: "Same-day cooling repairs",
      href: "/locations/manhattan",
      image:
        "https://images.unsplash.com/photo-1631545806606-099302870996?w=800&q=80",
    },
    {
      title: "Furnace & Boiler Experts",
      subtitle: "Stay warm all NYC winter",
      href: "/services/furnace-repair",
      image:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    },
  ],
} as const;

export function getServiceImage(slug: string): string {
  return (
    images.services[slug as keyof typeof images.services] ??
    images.hero
  );
}

export function getLocationImage(slug: string): string {
  return (
    images.locations[slug as keyof typeof images.locations] ??
    images.locations.default
  );
}
