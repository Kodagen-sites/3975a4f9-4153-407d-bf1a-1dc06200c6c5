import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/manifest-image";
import PageHero from "@/components/PageHero";
import { FadeUp, StaggerChildren, CardTiltLayer, TextReveal } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { breadcrumbSchema, eventSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "Events & Our Space",
  description:
    "Readings, launches, open mics, and the reading club — plus a look inside the Cobalt Books shop on Marlowe Street.",
};

const brand = {
  name: siteConfig.company.name,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
};

const EVENTS = [
  { date: "Thursday, July 9 · 7:00pm", iso: "2026-07-09T19:00:00-04:00", title: "Reading Club: 'The Overstory'", detail: "Our first-Thursday club digs into Richard Powers. New members welcome — coffee and pastries on the house." },
  { date: "Saturday, July 11 · 6:30pm", iso: "2026-07-11T18:30:00-04:00", title: "In Conversation: Ada Okonkwo", detail: "Launch night for Ada's second novel, followed by Q&A and signing. Signed copies available." },
  { date: "Wednesday, July 15 · 8:00pm", iso: "2026-07-15T20:00:00-04:00", title: "Poetry Open Mic", detail: "Five minutes, any poem, any voice. Sign-ups at the counter from 7:30." },
  { date: "Friday, July 24 · 7:00pm", iso: "2026-07-24T19:00:00-04:00", title: "Debut Fiction Night", detail: "Three first-time novelists read from their new books. Wine and warm introductions included." },
];

const GALLERY = [
  { slot: "gallery-1", span: "row-span-2" },
  { slot: "gallery-2", span: "" },
  { slot: "gallery-3", span: "row-span-2" },
  { slot: "gallery-4", span: "" },
  { slot: "gallery-5", span: "" },
  { slot: "gallery-6", span: "row-span-2" },
];

export default function WorkPage() {
  return (
    <>
      <SEOHead
        title={`Events & Our Space — ${siteConfig.company.name}`}
        description={metadata.description as string}
        path="/work"
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.seo.siteUrl },
            { name: "Events & Our Space", url: `${siteConfig.seo.siteUrl}/work` },
          ]),
          ...EVENTS.map((e) =>
            eventSchema({
              event: {
                name: e.title,
                description: e.detail,
                startDate: e.iso,
                location: {
                  name: siteConfig.company.name,
                  address: {
                    streetAddress: siteConfig.seo.structuredData.address.streetAddress,
                    addressLocality: siteConfig.seo.structuredData.address.addressLocality,
                    addressRegion: siteConfig.seo.structuredData.address.addressRegion,
                    postalCode: siteConfig.seo.structuredData.address.postalCode,
                    addressCountry: siteConfig.seo.structuredData.address.addressCountry,
                  },
                },
              },
              organizer: brand,
              eventUrl: `${siteConfig.seo.siteUrl}/work`,
            }),
          ),
        ]}
      />

      <PageHero
        eyebrow="What's on"
        title="Events & our space"
        image={img("section-work-hero", "bookstore author event evening")}
        intro="The store is more than shelves — it's the neighborhood's living room. Here's what's coming up and what it looks like inside."
      />

      {/* Events */}
      <section className="section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 flex items-end justify-between">
            <TextReveal as="h2" className="font-display text-[clamp(28px,4vw,52px)] font-medium leading-tight tracking-[-0.02em] text-white">
              Upcoming events
            </TextReveal>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
              Free · seats first-come
            </span>
          </div>

          <StaggerChildren className="flex flex-col divide-y divide-white/10">
            {EVENTS.map((e) => (
              <FadeUp
                key={e.title}
                className="flex flex-col gap-3 py-7 md:flex-row md:items-start md:gap-10"
              >
                <div className="flex items-center gap-3 md:w-64 md:flex-shrink-0">
                  <CalendarDays className="text-primary" size={18} />
                  <span className="font-mono text-xs uppercase tracking-[0.15em] text-white/60">
                    {e.date}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl text-white md:text-2xl">{e.title}</h3>
                  <p className="mt-2 max-w-[60ch] leading-relaxed text-white/65">{e.detail}</p>
                </div>
              </FadeUp>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Gallery */}
      <section className="border-t border-white/10 bg-bg-contrast/30 section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
            Inside the shop
          </div>
          <StaggerChildren className="grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-3 md:auto-rows-[220px]">
            {GALLERY.map((g, i) => (
              <FadeUp key={g.slot} className={g.span}>
                <CardTiltLayer className="h-full">
                  <div className="h-full overflow-hidden rounded-2xl border border-white/10">
                    <img
                      src={img(g.slot, "bookstore interior")}
                      alt={siteConfig.gallery[i]?.alt || "Inside Cobalt Books"}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </CardTiltLayer>
              </FadeUp>
            ))}
          </StaggerChildren>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-sm font-medium text-white transition hover:bg-accent hover:text-ink"
            >
              {siteConfig.cta.primary} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
