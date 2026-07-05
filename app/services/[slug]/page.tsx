import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/manifest-image";
import PageHero from "@/components/PageHero";
import { FadeUp, StaggerChildren } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { serviceSchema, breadcrumbSchema } from "@/lib/seo/structured-data";

const brand = {
  name: siteConfig.company.name,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
};

export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return { title: "Not found" };
  return { title: service.name, description: service.description };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = siteConfig.services.filter((s) => s.slug !== slug);

  return (
    <>
      <SEOHead
        title={`${service.name} — ${siteConfig.company.name}`}
        description={service.description}
        path={`/services/${service.slug}`}
        jsonLd={[
          serviceSchema({
            service,
            provider: brand,
            serviceUrl: `${siteConfig.seo.siteUrl}/services/${service.slug}`,
          }),
          breadcrumbSchema([
            { name: "Home", url: siteConfig.seo.siteUrl },
            { name: "The Shelves", url: `${siteConfig.seo.siteUrl}/services` },
            { name: service.name, url: `${siteConfig.seo.siteUrl}/services/${service.slug}` },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Collection"
        title={service.name}
        image={img(`service-${service.slug}`, service.name)}
        intro={service.description}
      />

      <section className="section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <Link
            href="/services"
            className="mb-12 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/60 transition hover:text-white"
          >
            <ArrowLeft size={14} /> All collections
          </Link>

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-lg leading-relaxed text-white/75">{service.description}</p>
              {service.highlights && (
                <ul className="mt-10 space-y-4">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <Check className="mt-1 flex-shrink-0 text-primary" size={18} />
                      <span className="text-white/80">{h}</span>
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href="/contact"
                className="mt-12 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-display text-sm font-medium text-white transition hover:bg-accent hover:text-ink"
              >
                {siteConfig.cta.primary} →
              </Link>
            </div>

            <div>
              <div className="mb-6 font-mono text-[11px] uppercase tracking-[0.28em] text-primary">
                More collections
              </div>
              <StaggerChildren className="flex flex-col gap-3">
                {others.map((o) => (
                  <FadeUp key={o.slug}>
                    <Link
                      href={`/services/${o.slug}`}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-bg-contrast/40 px-5 py-4 transition hover:border-primary/50"
                    >
                      <span className="font-display text-lg text-white">{o.name}</span>
                      <span className="font-mono text-xs text-white/40">→</span>
                    </Link>
                  </FadeUp>
                ))}
              </StaggerChildren>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
