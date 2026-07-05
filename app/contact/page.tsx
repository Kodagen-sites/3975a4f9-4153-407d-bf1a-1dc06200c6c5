import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/manifest-image";
import PageHero from "@/components/PageHero";
import { FadeUp, StaggerChildren } from "@/components/motion";
import { SocialLinks } from "@/components/social-icons";
import { SEOHead } from "@/components/seo/SEOHead";
import { localBusinessSchema, breadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Find Cobalt Books on Marlowe Street in Brooklyn — hours, directions, phone, and email. The door's open and the coffee's on.",
};

const brand = {
  name: siteConfig.company.name,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
  socials: siteConfig.socials,
};

const HOURS = [
  { day: "Mon – Thu", time: "10:00 – 20:00" },
  { day: "Fri – Sat", time: "10:00 – 22:00" },
  { day: "Sunday", time: "11:00 – 18:00" },
];

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  siteConfig.company.location,
)}&output=embed`;

export default function ContactPage() {
  const { email, phone, location } = siteConfig.company;
  return (
    <>
      <SEOHead
        title={`Visit — ${siteConfig.company.name}`}
        description={metadata.description as string}
        path="/contact"
        jsonLd={[
          localBusinessSchema({
            brand,
            address: siteConfig.seo.structuredData.address,
            hours: siteConfig.seo.structuredData.hours.map((h) => ({
              dayOfWeek: h.days as any,
              opens: h.opens,
              closes: h.closes,
            })),
            priceRange: siteConfig.seo.structuredData.priceRange as any,
            businessType: siteConfig.seo.structuredData.businessType,
            geo: siteConfig.seo.structuredData.geo,
          }),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.seo.siteUrl },
            { name: "Visit", url: `${siteConfig.seo.siteUrl}/contact` },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Come say hello"
        title="Visit the shop"
        image={img("section-contact-hero", "bookshop storefront street")}
        intro="128 Marlowe Street, Brooklyn. A short detour, well worth taking."
      />

      <section className="section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
            <StaggerChildren className="flex flex-col gap-8">
              <FadeUp>
                <h2 className="font-display text-[clamp(24px,3vw,40px)] font-medium leading-tight text-white">
                  Find us
                </h2>
                <p className="mt-4 max-w-[46ch] leading-relaxed text-white/70">
                  {siteConfig.ctaBlock.description}
                </p>
              </FadeUp>

              <FadeUp className="flex flex-col gap-5">
                <a href={`mailto:${email}`} className="flex items-start gap-4 text-white/80 transition hover:text-white">
                  <Mail className="mt-0.5 text-primary" size={20} />
                  <span>{email}</span>
                </a>
                <a href={`tel:${phone}`} className="flex items-start gap-4 text-white/80 transition hover:text-white">
                  <Phone className="mt-0.5 text-primary" size={20} />
                  <span>{phone}</span>
                </a>
                <div className="flex items-start gap-4 text-white/80">
                  <MapPin className="mt-0.5 text-primary" size={20} />
                  <span>{location}</span>
                </div>
              </FadeUp>

              <FadeUp>
                <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-primary">
                  <Clock size={16} /> Opening hours
                </div>
                <ul className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-bg-contrast/40">
                  {HOURS.map((h) => (
                    <li key={h.day} className="flex items-center justify-between px-5 py-3.5">
                      <span className="text-white/80">{h.day}</span>
                      <span className="font-mono text-sm text-white/60">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </FadeUp>

              <FadeUp>
                <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">
                  Follow along
                </div>
                <SocialLinks socials={siteConfig.socials} className="gap-5 text-white/80" iconClassName="h-6 w-6" />
              </FadeUp>
            </StaggerChildren>

            <FadeUp className="min-h-[420px]">
              <div className="h-full w-full overflow-hidden rounded-3xl border border-white/10">
                <iframe
                  title={`Map to ${siteConfig.company.name}`}
                  src={mapSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[420px] w-full"
                  style={{ border: 0, filter: "grayscale(0.3) contrast(1.05)" }}
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
