import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/manifest-image";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import { StaggerChildren, FadeUp } from "@/components/motion";
import { SEOHead } from "@/components/seo/SEOHead";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo/structured-data";

export const metadata: Metadata = {
  title: "The Shelves",
  description:
    "New arrivals, used and rare finds, staff picks, author events, and our monthly reading club — everything that lives on the shelves at Cobalt Books.",
};

const brand = {
  name: siteConfig.company.name,
  description: siteConfig.company.description,
  email: siteConfig.company.email,
  phone: siteConfig.company.phone,
  location: siteConfig.company.location,
  url: siteConfig.seo.siteUrl,
};

export default function ServicesPage() {
  return (
    <>
      <SEOHead
        title={`The Shelves — ${siteConfig.company.name}`}
        description={metadata.description as string}
        path="/services"
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", url: siteConfig.seo.siteUrl },
            { name: "The Shelves", url: `${siteConfig.seo.siteUrl}/services` },
          ]),
          ...siteConfig.services.map((s) =>
            serviceSchema({
              service: s,
              provider: brand,
              serviceUrl: `${siteConfig.seo.siteUrl}/services/${s.slug}`,
            }),
          ),
        ]}
      />

      <PageHero
        eyebrow="What's in store"
        title={siteConfig.servicesHeading}
        image={img("section-services-hero", "bookstore shelves spines")}
        intro="Five ways in. Every one of them curated by someone who actually reads."
      />

      <section className="section-pad">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <StaggerChildren className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.services.map((service, i) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={i}
                imageSrc={img(`service-${service.slug}`, service.name)}
              />
            ))}
          </StaggerChildren>

          <FadeUp className="mt-16 rounded-3xl border border-white/10 bg-bg-contrast/40 p-10 text-center md:p-14">
            <h2 className="mx-auto max-w-[22ch] font-display text-[clamp(24px,3.5vw,44px)] font-medium leading-tight text-white">
              Not sure where to start? Tell us one book you loved.
            </h2>
            <p className="mx-auto mt-4 max-w-[50ch] text-white/70">
              That's all our booksellers need. Come in or drop us a line and
              we'll hand you three more you'll love just as much.
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
