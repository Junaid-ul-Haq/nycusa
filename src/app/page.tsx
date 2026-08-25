import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { PromoBanners } from "@/components/sections/PromoBanners";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { LocationsPreview } from "@/components/sections/LocationsPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { TestimonialsPreview } from "@/components/sections/TestimonialsPreview";
import { CTASection } from "@/components/sections/CTASection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Emergency HVAC NYC",
  description:
    "Licensed 24/7 emergency HVAC in New York City. AC repair, furnace service, heat pumps and duct cleaning across Manhattan, Brooklyn, Queens, the Bronx, Staten Island, Long Island and Westchester.",
  path: "/",
  keywords: [
    "HVAC NYC",
    "emergency HVAC New York",
    "HVAC near me NYC",
    "24 hour HVAC Manhattan",
    "AC repair Brooklyn",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero
        title="Trusted NYC HVAC Experts — Available 24/7"
        subtitle="Emergency heating and cooling, AC repair, furnace service, heat pumps and duct cleaning across New York City and the metro area. Licensed, insured and ready when you need us."
        page="home"
      />
      <TrustBar />
      <PromoBanners />
      <ServicesPreview />
      <LocationsPreview />
      <WhyChooseUs />
      <TestimonialsPreview />
      <CTASection page="home-cta" />
    </>
  );
}
