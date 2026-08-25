export const blogImages: Record<string, string> = {
  "ac-not-cooling-nyc":
    "https://images.unsplash.com/photo-1631545806606-099302870996?w=800&q=80",
  "emergency-hvac-cost-nyc":
    "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
  "furnace-not-heating-checklist":
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  "heat-pump-vs-furnace-nyc":
    "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800&q=80",
  "how-to-choose-hvac-contractor-nyc":
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
  "landlord-hvac-responsibilities-nyc":
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  "signs-dirty-air-ducts-nyc":
    "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80",
  "thermostat-not-working-nyc":
    "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80",
  "uneven-heating-cooling-nyc":
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80",
  "winter-hvac-preparation-nyc":
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80",
  "strange-hvac-noises-nyc":
    "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80",
  "old-hvac-system-replacement-nyc":
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&q=80",
  "hvac-installation-cost-nyc":
    "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80",
  "emergency-hvac-new-york-guide":
    "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=800&q=80",
  default:
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
};

export const blogBanner =
  "https://images.unsplash.com/photo-1631545806606-099302870996?w=1200&q=80";

export function getBlogImage(slug: string): string {
  return blogImages[slug] ?? blogImages.default;
}

export const blogCategories = [
  "All",
  "Emergency Tips",
  "Heating Advice",
  "Cooling Advice",
  "Homeowner Guides",
  "Cost Guides",
  "Local Guides",
] as const;
