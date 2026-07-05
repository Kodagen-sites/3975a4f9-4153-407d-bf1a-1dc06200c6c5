import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/manifest-image";
import HeroInteractive from "@/components/HeroInteractive";
import ServiceCard from "@/components/ServiceCard";
import { FadeUp, StaggerChildren, Marquee, NumberCounter, TextReveal } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import {
  organizationSchema,
  websiteSchema,
  localBusinessSchema,
} from "@/lib/seo/structured-data";

const brand = {
  name: siteConfig.company.name,
  tagline: siteConfig.company.tagline,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
  socials: siteConfig.socials,
};

const UPCOMING = [
  { date: "Thu · Jul 9", title: "Reading Club: 'The Overstory'", detail: "First-Thursday discussion, 7pm, coffee on us." },
  { date: "Sat · Jul 11", title: "In Conversation: Ada Okonkwo", detail: "New novel launch + signing, 6:30pm." },
  { date: "Wed · Jul 15", title: "Poetry Open Mic", detail: "Sign-ups at the counter, all voices welcome, 8pm." },
];

export default function HomePage() {
  return (
    <>
      <SEOHead
        path="/"
        jsonLd={[
          organizationSchema(brand, siteConfig.seo.structuredData.address),
          websiteSchema({ brand }),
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
        ]}
      />

      <HeroInteractive image={img("section-hero", "cozy bookstore interior")} />

      {/* Trust bar */}
      <div className="border-y border-white/10 bg-bg-contrast/40 py-5">
        <Marquee speed={38} pauseOnHover>
          {siteConfig.trustBar.map((t) => (
            <span
              key={t}
              className="mx-6 font-mono text-xs uppercase tracking-[0.28em] text-white/50"
            >
              {t} <span className="ml-6 text-primary">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* Featured collections */}
      <section className="section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
                Featured collections
              </div>
              <TextReveal as="h2" className="max-w-[16ch] font-display text-[clamp(30px,4.5vw,56px)] font-medium leading-[1.02] tracking-[-0.02em] text-white">
                {siteConfig.servicesHeading}
              </TextReveal>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/70 transition hover:text-white"
            >
              Browse every shelf <ArrowUpRight size={15} />
            </Link>
          </div>

          <StaggerChildren className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {siteConfig.services.map((service, i) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={i}
                imageSrc={img(`service-${service.slug}`, service.name)}
              />
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10 bg-bg-contrast/30 section-pad">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-8 px-6 md:grid-cols-4 md:px-10">
          {siteConfig.stats.map((s) => {
            const num = parseFloat(s.value.replace(/[^0-9.]/g, "")) || 0;
            const suffix = s.value.replace(/[0-9.]/g, "");
            return (
              <FadeUp key={s.label} className="text-center md:text-left">
                <div className="font-display text-[clamp(36px,5vw,64px)] font-semibold text-white">
                  <NumberCounter to={num} suffix={suffix} formatThousands />
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                  {s.label}
                </div>
              </FadeUp>
            );
          })}
        </div>
      </section>

      {/* Events teaser */}
      <section className="section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
                What's on
              </div>
              <TextReveal as="h2" className="font-display text-[clamp(30px,4.5vw,56px)] font-medium leading-[1.02] tracking-[-0.02em] text-white">
                The store after dark
              </TextReveal>
              <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-white/70">
                Readings, launches, and long conversations — most nights the
                back of the shop turns into the best room in the neighborhood.
                Free to attend, seats first-come.
              </p>
              <Link
                href="/work"
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-display text-sm text-white transition hover:border-white"
              >
                See the full calendar <ArrowUpRight size={15} />
              </Link>
            </div>

            <StaggerChildren className="flex flex-col gap-4">
              {UPCOMING.map((e) => (
                <FadeUp
                  key={e.title}
                  className="flex items-start gap-5 rounded-2xl border border-white/10 bg-bg-contrast/40 p-6 transition hover:border-primary/50"
                >
                  <CalendarDays className="mt-1 flex-shrink-0 text-primary" size={20} />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
                      {e.date}
                    </div>
                    <div className="mt-1 font-display text-xl text-white">{e.title}</div>
                    <div className="mt-1 text-sm text-white/65">{e.detail}</div>
                  </div>
                </FadeUp>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="relative overflow-hidden section-pad">
        <img
          src={img("section-about-hero", "reading nook books warm light")}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "brightness(0.3) saturate(0.85)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
        <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="max-w-[54ch]">
            <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
              Our story
            </div>
            <TextReveal as="h2" className="font-display text-[clamp(28px,4vw,52px)] font-medium leading-[1.05] tracking-[-0.02em] text-white">
              {siteConfig.aboutHeading}
            </TextReveal>
            <p className="mt-6 text-lg leading-relaxed text-white/75">
              {siteConfig.manifesto}
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/80 transition hover:text-white"
            >
              More about Cobalt <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA / Visit */}
      <section className="section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-bg-contrast to-bg p-10 text-center md:p-16">
            <FadeUp>
              <h2 className="mx-auto max-w-[20ch] font-display text-[clamp(30px,4.5vw,60px)] font-medium leading-[1.03] tracking-[-0.02em] text-white">
                {siteConfig.ctaBlock.heading}
              </h2>
              <p className="mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-white/70">
                {siteConfig.ctaBlock.description}
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-sm font-medium text-white transition hover:bg-accent hover:text-ink"
                >
                  {siteConfig.cta.primary} →
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-4 font-display text-sm text-white transition hover:border-white"
                >
                  Explore the shelves
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
