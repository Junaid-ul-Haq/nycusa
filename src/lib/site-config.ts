export const siteConfig = {
  name: "New York HVAC Experts",
  tagline: "Trusted 24/7 Heating & Cooling in New York",
  logo: {
    src: "/hvac-logo.png",
    alt: "New York HVAC Experts logo",
  },
  description:
    "Emergency HVAC repair, AC installation, furnace service, heat pumps and duct cleaning across New York City and the metro area. Licensed NYC heating and cooling technicians in Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island and Westchester.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.nycprousa.com",
  phone: {
    display: "(800) 987-6543",
    tel: "+18009876543",
  },
  email: "hello@nyhvacexperts.com",
  address: {
    street: "456 Climate Avenue",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "United States",
  },
  social: {
    facebook: "https://facebook.com",
    google: "https://google.com/maps",
  },
  hours: "24/7 Emergency HVAC in NYC",
  founded: 2012,
  serviceArea: "New York City & Metro Area",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About Us" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;
