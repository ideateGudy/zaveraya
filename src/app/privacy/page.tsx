import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ZAVÉRAYA's privacy policy under the Nigeria Data Protection Act 2023 (NDPA).",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
      <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
        Legal
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-medium mb-4 text-[color:var(--ink)]">
        Privacy Policy
      </h1>
      <p className="text-sm text-[color:var(--ink-muted)] mb-8">
        <strong>Last updated:</strong> November 2026 ·{" "}
        {/* TODO(client): have counsel review before launch */}
        <span>Draft pending legal counsel review before launch.</span>
      </p>

      <div className="space-y-8 text-sm sm:text-base text-[color:var(--ink-muted)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            1. Overview &amp; what we store
          </h2>
          <p>
            {siteConfig.brandName} (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
            &ldquo;us&rdquo;) operates {siteConfig.domain} in compliance with
            the Nigeria Data Protection Act 2023 (NDPA). This website does not
            store form submissions in a server-side database.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            2. Enquiry &amp; WhatsApp message content
          </h2>
          <p>
            When you submit an enquiry, discovery-call request, or studio
            design, your entered details (name, email, WhatsApp number, event
            details, and privacy preference) are formatted directly into a
            WhatsApp message sent by you to our studio on{" "}
            {siteConfig.whatsappDisplay}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            3. Cookies &amp; local storage
          </h2>
          <p>
            We use essential browser storage solely to remember your theme
            preference (light or dark) and your cookie-notice choice. No
            non-essential analytics scripts are loaded without your explicit
            consent.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            4. Photography consent &amp; private events
          </h2>
          <p>
            Event photography published on this site is shown with client
            permission. If you select &ldquo;Keep my event private / no social
            posting&rdquo;, our team will not photograph your event for
            portfolio or social media use.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            5. Retention &amp; your NDPA rights
          </h2>
          <p>
            Messages received via WhatsApp or email are retained only as long as
            needed to quote, produce, and administer your event, or as required
            by Nigerian law. Under the NDPA, you have the right to access,
            correct, or request deletion of your personal data, and to withdraw
            consent at any time.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            6. Contact for data requests
          </h2>
          <p>
            To exercise your rights or ask questions about this policy, email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center min-h-[44px] underline text-[color:var(--emerald-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
            >
              {siteConfig.email}
            </a>{" "}
            or message {siteConfig.whatsappDisplay}.
          </p>
        </section>
      </div>
    </div>
  );
}
