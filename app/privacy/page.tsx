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
  title: "Privacy Policy",
  description: `How ${company} collects, uses, and protects your personal information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-36 md:px-8 md:pt-44">
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-primary">Legal</p>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-white md:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-3 text-sm text-white/50">Effective {effectiveDate}</p>

      <div className="mt-12 space-y-8 leading-relaxed text-white/80 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-white [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
        <p>
          {company} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) respects your privacy.
          This policy explains what information we collect, how we use it, and the choices you have.
        </p>

        <h2>Information we collect</h2>
        <p>
          When you email us, sign up for the reading club, reserve a title, or attend an event,
          we may collect your name, email address, and phone number. When you browse this website
          we collect standard, anonymous analytics such as pages visited and device type.
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>To respond to enquiries and hold books or event seats you request.</li>
          <li>To send occasional updates about new arrivals and events — only if you opt in.</li>
          <li>To understand which parts of our site are useful and improve them.</li>
        </ul>

        <h2>Sharing</h2>
        <p>
          We never sell your personal information. We share it only with service providers that help
          us run the shop (for example, email delivery), and only as needed to provide that service.
        </p>

        <h2>Your choices</h2>
        <p>
          You can unsubscribe from any email at any time, and you can ask us to access, correct, or
          delete the information we hold about you by writing to{" "}
          <a href={`mailto:${email}`} className="text-primary hover:underline">{email}</a>.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? Reach us at{" "}
          <a href={`mailto:${email}`} className="text-primary hover:underline">{email}</a> or visit
          us at {jurisdiction}.
        </p>
      </div>
    </div>
  );
}
