import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/manifest-image";
import PageHero from "@/components/PageHero";
import { FadeUp, StaggerChildren, TextReveal, NumberCounter } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { organizationSchema, breadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Cobalt Books came to be — an independent Brooklyn bookstore built on curation, community, and a very well-worn reading armchair.",
};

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

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title={`About — ${siteConfig.company.name}`}
        description={metadata.description as string}
        path="/about"
        jsonLd={[
          organizationSchema(brand, siteConfig.seo.structuredData.address),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.seo.siteUrl },
            { name: "About", url: `${siteConfig.seo.siteUrl}/about` },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Our story"
        title={siteConfig.aboutHeading}
        image={img("section-about-hero", "reading nook books warm light")}
        intro={siteConfig.company.tagline}
      />

      <section className="section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <TextReveal as="h2" className="font-display text-[clamp(26px,3.5vw,44px)] font-medium leading-[1.1] tracking-[-0.02em] text-white">
                A bookstore, the old-fashioned way
              </TextReveal>
              <p className="mt-8 text-lg leading-relaxed text-white/75">
                {siteConfig.aboutStory}
              </p>
              <p className="mt-6 border-l-2 border-primary pl-6 font-display text-xl italic leading-relaxed text-accent">
                {siteConfig.manifesto}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 self-start">
              {siteConfig.stats.map((s) => {
                const num = parseFloat(s.value.replace(/[^0-9.]/g, "")) || 0;
                const suffix = s.value.replace(/[0-9.]/g, "");
                return (
                  <FadeUp key={s.label} className="rounded-2xl border border-white/10 bg-bg-contrast/40 p-6">
                    <div className="font-display text-4xl font-semibold text-white">
                      <NumberCounter to={num} suffix={suffix} formatThousands />
                    </div>
                    <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                      {s.label}
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-white/10 section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
            What we believe
          </div>
          <StaggerChildren className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {siteConfig.values.map((v) => (
              <FadeUp key={v.title}>
                <h3 className="font-display text-2xl text-white">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{v.description}</p>
              </FadeUp>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* How we curate */}
      <section className="border-t border-white/10 bg-bg-contrast/30 section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
            How we curate
          </div>
          <StaggerChildren className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {siteConfig.process.map((p) => (
              <FadeUp key={p.step} className="flex gap-5">
                <div className="font-display text-4xl font-semibold text-primary/60">
                  0{p.step}
                </div>
                <div>
                  <h3 className="font-display text-xl text-white">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{p.description}</p>
                </div>
              </FadeUp>
            ))}
          </StaggerChildren>
          <div className="mt-14">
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
