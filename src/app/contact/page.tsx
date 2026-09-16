import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CallButton } from "@/components/ui/CallButton";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: `Contact ${siteConfig.name} for emergency HVAC, quotes and bookings. Call ${siteConfig.phone.display} 24/7 or email ${siteConfig.email}.`,
  path: "/contact",
  keywords: ["contact HVAC NYC", "HVAC phone number New York", "emergency HVAC contact NYC"],
});

const contactFaqs = [
  {
    question: "What's the fastest way to reach you for an HVAC emergency?",
    answer:
      "Call us directly rather than using the callback form — phone calls are routed straight to an on-call technician, while the form is checked during business hours and isn't meant for urgent no-heat or no-AC situations.",
  },
  {
    question: "Do you charge for an estimate?",
    answer:
      "In-person estimates for installations and larger repairs are free. Emergency diagnostic visits carry a standard service-call fee, which is applied toward the repair cost if you choose to proceed.",
  },
  {
    question: "Which NYC boroughs and areas do you actually service?",
    answer:
      "We cover all five boroughs plus Long Island and Westchester County. Response times vary by area — see our locations page for typical response windows in your neighborhood.",
  },
  {
    question: "Can you coordinate directly with my building super or management company?",
    answer:
      "Yes — for co-ops, condos and rental buildings, we regularly handle scheduling, certificate-of-insurance requests and access coordination directly with building management on your behalf.",
  },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ]}
      />
      <FaqJsonLd faqs={contactFaqs} />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
        />

        <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Contact Us
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600">
          Need HVAC help urgently or want a free quote? Get in touch — we&apos;re
          available 24 hours a day, 7 days a week.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h2 className="font-semibold text-slate-900">Call Us (Fastest)</h2>
              <p className="mt-2 text-sm text-slate-600">
                For emergencies, call now — we aim to respond within 60 minutes
                in the NYC metro area.
              </p>
              <div className="mt-4">
                <CallButton variant="primary" page="contact" />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="font-semibold text-slate-900">Email</h2>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 block text-primary hover:underline"
              >
                {siteConfig.email}
              </a>
              <p className="mt-2 text-sm text-slate-500">
                We respond to emails within 2 hours during business hours.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="font-semibold text-slate-900">Office Address</h2>
              <address className="mt-2 text-sm not-italic leading-relaxed text-slate-600">
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                <br />
                {siteConfig.address.country}
              </address>
            </div>

            <div className="rounded-xl border border-slate-200 p-6">
              <h2 className="font-semibold text-slate-900">Opening Hours</h2>
              <p className="mt-2 text-sm text-slate-600">
                Emergency service: <strong>24/7</strong>
                <br />
                Office hours: Mon–Fri 8am–6pm, Sat 9am–4pm
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900">Request a Callback</h2>
            <p className="mt-2 text-sm text-slate-600">
              Fill in your details and we&apos;ll call you back within 30 minutes.
            </p>
            <form className="mt-6 space-y-4" action="#" method="POST">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="service" className="block text-sm font-medium text-slate-700">
                  Service Required
                </label>
                <select
                  id="service"
                  name="service"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="">Select a service</option>
                  <option value="emergency">Emergency HVAC</option>
                  <option value="ac">AC Repair</option>
                  <option value="furnace">Furnace Repair</option>
                  <option value="heat-pump">Heat Pump Services</option>
                  <option value="duct">Duct Cleaning</option>
                  <option value="maintenance">HVAC Maintenance</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                  Message (optional)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
              >
                Request Callback
              </button>
              <p className="text-xs text-slate-400">
                Form submission will be connected when you share your preferred
                contact method (email service, CRM, etc.).
              </p>
            </form>
          </div>
        </div>

        <div className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            Common Questions Before You Call
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {contactFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="font-semibold text-slate-900">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
