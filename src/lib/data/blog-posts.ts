export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  keywords: string[];
  publishedAt: string;
  readTime: string;
  category: string;
  featured?: boolean;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "ac-not-cooling-nyc",
    title: "AC Not Cooling in NYC? Troubleshooting Before You Call",
    excerpt:
      "Your air conditioner stopped cooling your NYC apartment. Check these common causes before calling an HVAC technician in New York.",
    content: `When your AC stops cooling in a New York summer, indoor temperatures can climb fast — especially in upper-floor apartments with poor insulation.

**Check the thermostat**
Ensure it's set to COOL mode and the target temperature is below the current room temperature. Replace batteries if it's a wireless unit.

**Check the air filter**
A clogged filter restricts airflow and reduces cooling. NYC apartments with pets or renovation dust may need monthly filter changes.

**Check the circuit breaker**
A tripped breaker is common in older NYC buildings. Reset once — if it trips again, call a licensed HVAC technician.

**Window unit vs central AC**
Window units may need the filter cleaned or refrigerant recharged. Central systems may have frozen coils from restricted airflow.

**When to call a professional**
Refrigerant leaks, compressor failures, and electrical issues require licensed HVAC repair in NYC. Don't attempt refrigerant work yourself.`,
    keywords: ["AC not cooling NYC", "air conditioner not working New York", "AC repair NYC"],
    publishedAt: "2026-01-15",
    readTime: "4 min read",
    category: "Cooling Advice",
    featured: true,
  },
  {
    slug: "emergency-hvac-cost-nyc",
    title: "How Much Does Emergency HVAC Repair Cost in NYC? (2026 Guide)",
    excerpt:
      "Emergency HVAC prices in New York City explained — service call fees, hourly rates and what affects the total cost in NYC.",
    content: `When your heat fails in a NYC winter or AC dies during a heat advisory, cost is secondary — but understanding New York pricing helps you avoid surprises.

**Typical emergency HVAC costs in NYC**
Service call fees range from $150–$275 during standard hours and $200–$450 for after-hours emergencies. Hourly rates typically fall between $100–$180 in Manhattan and $85–$150 in outer boroughs.

**Why NYC costs more**
New York City prices run 30–50% above the national average due to licensing, parking, building access rules, and higher operating costs.

**What affects the price?**
Borough, time of day, building type, and parts required all influence the final bill. No-heat emergencies in winter often cost more due to demand.

**How to get a fair price**
Always ask for an estimate before work begins. Reputable NYC HVAC contractors explain service fees upfront and provide written invoices.`,
    keywords: ["emergency HVAC cost NYC", "HVAC service call fee New York", "24 hour HVAC price NYC"],
    publishedAt: "2026-01-22",
    readTime: "5 min read",
    category: "Cost Guides",
  },
  {
    slug: "furnace-not-heating-checklist",
    title: "Furnace Not Heating in NYC? A Troubleshooting Checklist",
    excerpt:
      "Before calling a licensed NYC HVAC technician, check these common causes of furnace and boiler failures in New York apartments.",
    content: `When you have no heat in your NYC home, it's urgent — especially between October and May when landlords must provide heat.

**Check the thermostat**
Ensure it's set to HEAT and the temperature is above the current room reading. Try replacing batteries.

**Check the circuit breaker**
Electric furnaces and boiler pumps may trip breakers. Reset once — if it trips again, call a professional.

**Check the pilot light (gas furnaces)**
If the pilot is out, follow manufacturer instructions. In NYC, gas work may require a licensed professional.

**Building-wide outage?**
In NYC apartments, a building-wide heat outage may be a boiler issue managed by your super — not your individual unit.

**NYC heat law reminder**
Landlords must provide heat to 68°F when outdoor temps fall below 55°F during daytime hours from October 1 through May 31.

If you smell gas, leave the building and call 911 or Con Edison immediately.`,
    keywords: ["furnace not heating NYC", "no heat fix New York", "boiler repair NYC"],
    publishedAt: "2026-02-08",
    readTime: "5 min read",
    category: "Heating Advice",
  },
  {
    slug: "heat-pump-vs-furnace-nyc",
    title: "Heat Pump vs Furnace in NYC: Which Is Right for Your Home?",
    excerpt:
      "Compare heat pumps and furnaces for New York City homes — efficiency, cost, and what works best in NYC buildings.",
    content: `Choosing between a heat pump and furnace in NYC depends on your building, budget and long-term energy goals.

**Heat pumps**
Provide heating and cooling from one system. Modern cold-climate models work efficiently in NYC winters. Ideal for apartments without ductwork when using ductless mini-splits.

**Furnaces and boilers**
Common in NYC's older housing stock. Gas furnaces heat quickly; steam radiators are found in many pre-war buildings. Replacement costs vary widely.

**Energy costs in NYC**
Heat pumps typically use 30–50% less energy than electric resistance heating. Con Edison offers rebates on qualifying heat pump installations.

**Which should you choose?**
Apartments without ducts → ductless heat pump. Homes with existing ductwork → central heat pump or furnace depending on age and condition. Consult a licensed NYC HVAC contractor for a building-specific assessment.`,
    keywords: ["heat pump vs furnace NYC", "best heating system New York", "heat pump installation NYC"],
    publishedAt: "2026-02-20",
    readTime: "6 min read",
    category: "Homeowner Guides",
  },
  {
    slug: "how-to-choose-hvac-contractor-nyc",
    title: "How to Choose a Reliable HVAC Contractor in New York City",
    excerpt:
      "What NYC homeowners and renters should look for when hiring a licensed HVAC contractor in New York.",
    content: `Choosing the right HVAC contractor in New York protects your comfort, your wallet and your safety.

**Verify NYC licensing**
HVAC contractors in New York must hold valid licenses. Verify credentials before hiring — unlicensed operators are common and risky, especially for gas work.

**Check insurance**
Reputable NYC HVAC companies carry general liability insurance and workers' comp. Ask for proof before work begins.

**Read reviews**
Look for consistent 4.5+ star ratings on Google and Yelp. NYC-specific reviews mentioning your borough are most relevant.

**Get written estimates**
Always get at least two written quotes for installations. Emergency repairs should include upfront service fee disclosure.

**Ask about warranties**
Quality contractors offer 1-year guarantees on repairs and manufacturer warranties on new equipment installations.`,
    keywords: ["how to choose HVAC contractor NYC", "reliable HVAC New York", "licensed HVAC NYC"],
    publishedAt: "2026-03-01",
    readTime: "5 min read",
    category: "Homeowner Guides",
  },
  {
    slug: "landlord-hvac-responsibilities-nyc",
    title: "Landlord HVAC Responsibilities in NYC: What You Must Know",
    excerpt:
      "New York City landlord obligations for heating, cooling and tenant rights under NYC housing law.",
    content: `If you're a NYC landlord, heating isn't optional — it's a legal obligation under New York housing law.

**Heat requirements**
Landlords must provide heat from October 1 through May 31. When outdoor temps fall below 55°F during the day, indoor temps must reach at least 68°F. At night (10pm–6am), minimum is 62°F.

**HVAC maintenance**
Landlords must maintain heating systems in working order. Annual boiler inspections are required for buildings with certain heating systems.

**Tenant rights**
Tenants can call 311 to report heat violations. HPD can issue fines for non-compliance — typically starting at $250–$500 per day.

**AC considerations**
While AC isn't legally required, window AC bracket safety and electrical capacity are landlord concerns in many leases.

**Best practice**
Schedule fall HVAC maintenance before October 1 to avoid emergency no-heat calls and potential violations.`,
    keywords: ["landlord HVAC responsibilities NYC", "NYC tenant rights heat", "NYC housing code heating"],
    publishedAt: "2026-03-15",
    readTime: "5 min read",
    category: "Local Guides",
  },
  {
    slug: "signs-dirty-air-ducts-nyc",
    title: "5 Signs Your NYC Home Needs Air Duct Cleaning",
    excerpt:
      "Dirty ducts reduce air quality and HVAC efficiency. Here are the warning signs NYC homeowners should watch for.",
    content: `NYC's older buildings often have duct systems with decades of accumulated dust, allergens and debris.

**1. Visible dust from vents**
Dust blowing from registers when the system starts is a clear sign ducts need cleaning.

**2. Increased allergy symptoms**
More sneezing, coughing or congestion at home — especially after the HVAC runs — may indicate dirty ducts.

**3. Musty or moldy smells**
Odors when heating or cooling runs often mean mold or mildew in ductwork — common after NYC humidity spikes.

**4. Higher energy bills**
Restricted airflow forces your system to work harder, increasing Con Edison bills noticeably.

**5. Recent renovation**
Post-renovation dust in ducts is extremely common in NYC apartments. Schedule cleaning after major work.

Professional duct cleaning every 3–5 years is recommended for most NYC homes.`,
    keywords: ["dirty air ducts signs NYC", "duct cleaning New York", "air quality HVAC NYC"],
    publishedAt: "2026-03-28",
    readTime: "4 min read",
    category: "Homeowner Guides",
  },
  {
    slug: "thermostat-not-working-nyc",
    title: "Thermostat Not Working in NYC? 6 Quick Fixes",
    excerpt:
      "Before replacing your thermostat, try these simple fixes common in New York apartments and homes.",
    content: `A faulty thermostat can make it seem like your entire HVAC system has failed — when the fix may be simple.

**1. Replace batteries**
Wireless thermostats in NYC apartments often fail simply due to dead batteries.

**2. Check the mode setting**
Ensure HEAT or COOL is selected — not OFF or FAN ONLY.

**3. Clean the sensor**
Dust on the temperature sensor causes inaccurate readings. Gently clean with a soft brush.

**4. Check wiring connections**
Loose wires behind the thermostat plate are common after NYC apartment turnover. Turn off power before checking.

**5. Reset the thermostat**
Many smart thermostats have a reset button. Consult your manual for model-specific steps.

**6. When to upgrade**
If your thermostat is 15+ years old, upgrading to a smart thermostat can improve comfort and reduce energy bills — especially with Con Edison rebates.`,
    keywords: ["thermostat not working NYC", "thermostat repair New York", "smart thermostat NYC"],
    publishedAt: "2026-04-10",
    readTime: "4 min read",
    category: "Homeowner Guides",
  },
  {
    slug: "uneven-heating-cooling-nyc",
    title: "Uneven Heating and Cooling in NYC Apartments: Causes & Fixes",
    excerpt:
      "Why some rooms are too hot or too cold in your New York apartment — and what HVAC solutions actually work.",
    content: `Uneven temperatures are one of the most common HVAC complaints in NYC — especially in pre-war buildings with old ductwork or radiator systems.

**Common causes**
Blocked vents, closed radiator valves, poor insulation, sun exposure differences between rooms, and undersized HVAC equipment.

**Radiator buildings**
Steam radiator systems often heat unevenly. Bleeding radiators and balancing valves can help — your super may handle building-wide issues.

**Ducted systems**
Leaky or disconnected ducts in NYC row houses lose conditioned air before it reaches upper floors. Duct sealing and insulation help significantly.

**Mini-split solution**
Ductless mini-splits with multiple zones give room-by-room control — ideal for NYC apartments without central ductwork.

**Professional assessment**
An HVAC technician can perform airflow testing and recommend zoning solutions specific to your building type.`,
    keywords: ["uneven heating NYC", "uneven cooling apartment New York", "HVAC zoning NYC"],
    publishedAt: "2026-04-22",
    readTime: "5 min read",
    category: "Homeowner Guides",
  },
  {
    slug: "winter-hvac-preparation-nyc",
    title: "Winter HVAC Preparation for NYC Homeowners",
    excerpt:
      "Prepare your heating system before NYC's cold season. Essential maintenance steps for furnaces, boilers and heat pumps.",
    content: `New York winters are harsh on HVAC systems. Preparing before October 1 — when NYC heat law begins — prevents emergency breakdowns.

**Schedule a tune-up**
Annual furnace or boiler maintenance includes filter replacement, burner cleaning, safety checks and efficiency testing.

**Replace filters**
Clean filters improve airflow and reduce strain on your system throughout heating season.

**Test your thermostat**
Run the heat briefly in September to confirm everything works before you actually need it.

**Inspect radiators**
Bleed steam radiators that aren't heating evenly. Report building-wide issues to your super early.

**Seal drafts**
Windows and doors let cold air in, making your HVAC work harder. Weatherstripping saves on Con Edison bills.

**Know your shut-offs**
Locate gas shut-off valves and electrical disconnects before an emergency.`,
    keywords: ["winter HVAC preparation NYC", "furnace tune up New York", "heating maintenance NYC"],
    publishedAt: "2026-05-05",
    readTime: "5 min read",
    category: "Heating Advice",
  },
  {
    slug: "strange-hvac-noises-nyc",
    title: "Strange HVAC Noises in NYC: What They Mean and When to Worry",
    excerpt:
      "Banging, squealing, rattling or humming from your HVAC system? Decode common sounds in New York buildings.",
    content: `Unusual HVAC noises in NYC apartments shouldn't be ignored — some indicate serious problems requiring immediate attention.

**Banging or clanging**
Often caused by expanding ductwork or loose blower components. In steam radiator buildings, banging pipes ("water hammer") are common.

**Squealing**
Usually a worn belt or motor bearing in furnaces and blower units. Schedule service before complete failure.

**Rattling**
Loose panels, screws or debris in the blower compartment. Often a quick fix but can damage components if ignored.

**Hissing**
May indicate a refrigerant leak in AC systems — requires immediate professional attention.

**Grinding**
Serious — often a failing motor or compressor. Turn off the system and call an HVAC technician immediately.

**When it's an emergency**
Burning smells, loud grinding, or gas odors require shutting down the system and calling for emergency service.`,
    keywords: ["HVAC noises NYC", "furnace making noise New York", "AC strange sounds NYC"],
    publishedAt: "2026-05-18",
    readTime: "4 min read",
    category: "Emergency Tips",
  },
  {
    slug: "old-hvac-system-replacement-nyc",
    title: "When to Replace an Old HVAC System in NYC",
    excerpt:
      "Is your aging furnace or AC worth repairing? Signs it's time for HVAC replacement in New York buildings.",
    content: `NYC's housing stock includes thousands of HVAC systems past their expected lifespan — leading to frequent repairs and high energy bills.

**Age guidelines**
Furnaces: 15–20 years. Central AC: 12–15 years. Boilers: 20–30 years. Heat pumps: 10–15 years.

**Repair vs replace rule**
If repair costs exceed 50% of a new system and the unit is near end-of-life, replacement is usually smarter.

**Rising energy bills**
Older systems lose efficiency. A new ENERGY STAR unit can cut Con Edison bills by 20–40%.

**Frequent breakdowns**
Two or more major repairs in a single season signals declining reliability — especially risky before NYC winter.

**Rebates and incentives**
Con Edison and NYSERDA offer rebates on high-efficiency heat pumps and central AC upgrades. Factor these into your decision.

**Building considerations**
Co-op and condo boards may require approved contractors and permits for HVAC replacements in NYC.`,
    keywords: ["HVAC replacement NYC", "old furnace replace New York", "when to replace AC NYC"],
    publishedAt: "2026-06-01",
    readTime: "5 min read",
    category: "Cost Guides",
  },
  {
    slug: "hvac-installation-cost-nyc",
    title: "HVAC Installation Cost in NYC: 2026 Price Guide",
    excerpt:
      "How much does new HVAC installation cost in New York? Central AC, heat pumps, furnaces and mini-splits explained.",
    content: `HVAC installation costs in NYC vary widely by system type, building size and equipment efficiency.

**Central AC installation**
$3,500–$8,000+ for NYC homes depending on tonnage, ductwork condition and building access.

**Furnace replacement**
$3,000–$7,500 for gas furnaces. Boiler replacements in NYC pre-war buildings can run $5,000–$12,000+.

**Ductless mini-split**
$3,000–$5,000 per zone. Popular in NYC apartments — no ductwork required.

**Heat pump systems**
$4,000–$10,000+ depending on size. Con Edison rebates can offset $500–$2,000+ of cost.

**What affects NYC pricing**
Building type, permit requirements, equipment access (rooftop vs basement), and electrical upgrades all add to the total.

**Getting accurate quotes**
Always get three written estimates from licensed NYC HVAC contractors. Compare equipment brands, warranties and efficiency ratings.`,
    keywords: ["HVAC installation cost NYC", "AC installation price New York", "heat pump cost NYC"],
    publishedAt: "2026-06-15",
    readTime: "6 min read",
    category: "Cost Guides",
  },
  {
    slug: "emergency-hvac-new-york-guide",
    title: "Emergency HVAC in New York City: How to Find Help Fast",
    excerpt:
      "Need emergency heating or cooling in NYC? Response times, average costs and what to expect across all boroughs.",
    content: `New York's density and extreme seasons make fast emergency HVAC service essential for comfort and safety.

**Response times by borough**
Manhattan, Brooklyn and Queens: typically 45–60 minutes. Bronx and Staten Island: 60–75 minutes. Long Island and Westchester: 75–90 minutes.

**Emergency HVAC costs in New York**
After-hours service calls run $200–$450 plus parts and labor. No-heat emergencies during cold snaps may have premium pricing.

**What qualifies as an HVAC emergency?**
No heat when outdoor temps are below 55°F, complete AC failure during heat advisories, gas smells, carbon monoxide alarms, or burning/grinding sounds.

**How to verify your contractor**
Check NYC licensing, read recent Google reviews, and confirm upfront pricing before authorizing work.

**While waiting for your technician**
For no heat: close off unused rooms, use safe space heaters if available, and notify your super in apartment buildings. For AC failure: close blinds and stay hydrated during heat advisories.`,
    keywords: ["emergency HVAC New York", "HVAC in NYC", "24 hour HVAC New York", "emergency heating Manhattan"],
    publishedAt: "2026-07-01",
    readTime: "5 min read",
    category: "Local Guides",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getAllBlogSlugs(): string[] {
  return blogPosts.map((p) => p.slug);
}

export function getFeaturedPost(): BlogPost | undefined {
  return blogPosts.find((p) => p.featured) ?? blogPosts[0];
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getBlogPostBySlug(slug);
  if (!current) return blogPosts.slice(0, limit);
  return blogPosts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aMatch = a.category === current.category ? 1 : 0;
      const bMatch = b.category === current.category ? 1 : 0;
      return bMatch - aMatch;
    })
    .slice(0, limit);
}
