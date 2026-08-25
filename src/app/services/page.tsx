import { PagePoster } from "@/components/sections/PagePoster";
import { CTASection } from "@/components/sections/CTASection";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { services } from "@/lib/data/services";
import { images } from "@/lib/images";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "HVAC Services NYC",
  description:
    "Professional HVAC services in New York City. Emergency heating and cooling, AC repair, furnace service, heat pumps and duct cleaning. Available 24/7 across NYC.",
  path: "/services",
  keywords: [
    "HVAC services NYC",
    "emergency HVAC New York",
    "AC repair NYC",
    "furnace repair NYC",
    "duct cleaning NYC",
  ],
});

const emergencyService = services.find((s) => s.slug === "emergency-hvac")!;
const otherServices = services.filter((s) => s.slug !== "emergency-hvac");

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
        ]}
      />

      <PagePoster
        title="Our HVAC Services"
        subtitle="From emergency no-heat call-outs to AC installation and seasonal tune-ups — licensed and insured NYC HVAC technicians, backed by transparent pricing and a 1-year guarantee."
        image={images.servicesBanner}
        badge="6 Specialist Services"
        showCallButton
        page="services-index"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <AnimateIn animation="fade-up">
          <ServiceCard service={emergencyService} variant="featured" />
        </AnimateIn>

        <AnimateIn animation="fade-up" delay={150}>
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {services.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-white"
              >
                {s.title}
              </a>
            ))}
          </div>
        </AnimateIn>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {otherServices.map((service, i) => (
            <AnimateIn key={service.slug} animation="fade-up" delay={i * 100}>
              <div id={service.slug}>
                <ServiceCard service={service} variant="detailed" />
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn animation="scale-in" delay={200}>
          <div className="mt-16 grid gap-4 rounded-2xl bg-gradient-to-r from-primary to-primary-light p-6 text-white sm:grid-cols-3 sm:p-8">
            {[
              { icon: "❄️", text: "Licensed & Insured HVAC Techs" },
              { icon: "💵", text: "Upfront Transparent Pricing" },
              { icon: "✅", text: "1-Year Work Guarantee" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm"
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="text-sm font-semibold">{item.text}</span>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>

      <CTASection
        title="Need Help With Your HVAC System?"
        page="services-index"
      />
    </>
  );
}
