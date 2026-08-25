export type Testimonial = {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  service: string;
  date: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    location: "Manhattan, NY",
    rating: 5,
    text: "Our AC died during a heat wave in July. They arrived within an hour and had us cooling again by afternoon. Professional, friendly and fairly priced. Highly recommend.",
    service: "Emergency HVAC",
    date: "2025-11-12",
  },
  {
    id: "2",
    name: "James Patterson",
    location: "Brooklyn, NY",
    rating: 5,
    text: "Furnace stopped working in December and they came the same day. The technician explained everything clearly and our heat has been perfect since. Excellent service.",
    service: "Furnace Repair",
    date: "2025-12-03",
  },
  {
    id: "3",
    name: "Emma Richardson",
    location: "Queens, NY",
    rating: 5,
    text: "Duct cleaning made a huge difference — less dust and our AC runs quieter now. Very tidy work and they showed us before and after photos.",
    service: "Duct Cleaning",
    date: "2026-01-18",
  },
  {
    id: "4",
    name: "David Hughes",
    location: "Upper West Side, NY",
    rating: 5,
    text: "Installed a ductless mini-split in our pre-war apartment. Great communication throughout and the cooling is outstanding. Perfect for NYC buildings without ducts.",
    service: "Heat Pump Services",
    date: "2026-02-22",
  },
  {
    id: "5",
    name: "Priya Sharma",
    location: "Astoria, Queens",
    rating: 5,
    text: "Thermostat was causing uneven heating — they diagnosed a wiring issue two other companies missed. Fair quote and knowledgeable technician.",
    service: "HVAC Maintenance",
    date: "2026-03-05",
  },
  {
    id: "6",
    name: "Michael O'Brien",
    location: "Bronx, NY",
    rating: 5,
    text: "Boiler repair transformed our heating — apartment is warm and comfortable now. Fair quote, punctual and they checked for carbon monoxide too.",
    service: "Furnace Repair",
    date: "2026-04-01",
  },
  {
    id: "7",
    name: "Jennifer Lopez",
    location: "Williamsburg, Brooklyn",
    rating: 5,
    text: "No heat at 11pm in January — they were here in under an hour and got our radiator system working again. Lifesavers in a NYC winter!",
    service: "Emergency HVAC",
    date: "2026-04-15",
  },
  {
    id: "8",
    name: "Robert Chen",
    location: "Long Island City, Queens",
    rating: 5,
    text: "Replaced our old window AC units with a central system. The crew was professional, cleaned up perfectly, and explained the new thermostat thoroughly.",
    service: "AC Repair",
    date: "2026-04-28",
  },
  {
    id: "9",
    name: "Lisa Thompson",
    location: "Staten Island, NY",
    rating: 5,
    text: "AC compressor failed on a Sunday — they responded within 90 minutes and had cold air flowing again by noon. Couldn't ask for better service.",
    service: "AC Repair",
    date: "2026-05-10",
  },
  {
    id: "10",
    name: "Carlos Mendez",
    location: "Harlem, Manhattan",
    rating: 5,
    text: "Fixed a persistent uneven cooling issue in our co-op. Took time to explain the duct problem and gave us options. Very honest pricing.",
    service: "Duct Cleaning",
    date: "2026-05-22",
  },
  {
    id: "11",
    name: "Amanda Foster",
    location: "Park Slope, Brooklyn",
    rating: 5,
    text: "Our co-op board required licensed HVAC contractors for a heat pump install — they handled permits, inspections and the work was flawless.",
    service: "Heat Pump Services",
    date: "2026-06-08",
  },
  {
    id: "12",
    name: "Kevin Walsh",
    location: "Yonkers, NY",
    rating: 5,
    text: "Annual HVAC maintenance on our furnace before winter. Technician was thorough, replaced a worn part, and our heating bills dropped noticeably.",
    service: "HVAC Maintenance",
    date: "2026-06-20",
  },
  {
    id: "13",
    name: "Maria Santos",
    location: "Flushing, Queens",
    rating: 5,
    text: "Restaurant AC broke down on a Friday night — they came within the hour and got us back to comfortable temps for the dinner rush.",
    service: "Emergency HVAC",
    date: "2026-07-05",
  },
  {
    id: "14",
    name: "Thomas Wright",
    location: "Riverdale, Bronx",
    rating: 5,
    text: "Old boiler was failing every winter. They replaced it with a high-efficiency unit with minimal disruption. Professional from start to finish.",
    service: "Furnace Repair",
    date: "2026-07-20",
  },
  {
    id: "15",
    name: "Rachel Kim",
    location: "Great Neck, Long Island",
    rating: 5,
    text: "Heat pump installation with Con Edison rebate guidance saved us thousands. System heats and cools our home perfectly year-round.",
    service: "Heat Pump Services",
    date: "2026-08-01",
  },
];

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const avatarColors = [
  "bg-primary text-white",
  "bg-accent text-white",
  "bg-primary-light text-white",
  "bg-slate-700 text-white",
  "bg-cyan-600 text-white",
  "bg-teal-700 text-white",
];

export function getAvatarColor(id: string): string {
  const index = parseInt(id, 10) % avatarColors.length;
  return avatarColors[index] ?? avatarColors[0];
}
