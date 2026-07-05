import type { Metadata } from "next";
import { siteConfig } from "@/content/site-config";

const company = siteConfig.company.name;
const email = siteConfig.company.email;
const jurisdiction = siteConfig.company.location;
const effectiveDate = new Date().toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that apply when you use the ${company} website and services.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-36 md:px-8 md:pt-44">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">Legal</p>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-white md:text-5xl">
        Terms &amp; Conditions
      </h1>
      <p className="mt-3 text-sm text-white/50">Effective {effectiveDate}</p>

      <div className="mt-12 space-y-8 leading-relaxed text-white/80 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-white [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        <p>
          These terms govern your use of the {company} website and the services we offer. By using
          this site you agree to them.
        </p>

        <h2>Using this site</h2>
        <p>
          The content here — descriptions, event listings, and imagery — is provided for general
          information. We keep it as accurate as we can, but details such as event dates, stock, and
          hours can change without notice.
        </p>

        <h2>Events &amp; reservations</h2>
        <ul>
          <li>Event seats are free and offered first-come; a listing is not a guaranteed reservation.</li>
          <li>Held titles are kept at the counter for a reasonable period, then returned to the shelf.</li>
          <li>We may adjust or cancel an event; where we can, we&rsquo;ll let attendees know in advance.</li>
        </ul>

        <h2>Intellectual property</h2>
        <p>
          The {company} name, logo, and original site content belong to us. Please don&rsquo;t reuse
          them without permission. Book cover imagery and titles remain the property of their
          respective publishers and authors.
        </p>

        <h2>Liability</h2>
        <p>
          The site is provided &ldquo;as is.&rdquo; To the extent permitted by law, {company} is not
          liable for any loss arising from your use of it. Nothing here limits rights you have under
          applicable consumer law in {jurisdiction}.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Email us at{" "}
          <a href={`mailto:${email}`} className="text-primary hover:underline">{email}</a>.
        </p>
      </div>
    </div>
  );
}
