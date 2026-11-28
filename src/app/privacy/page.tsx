import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ZAVÉRAYA's privacy policy — how we collect, use and protect your personal data under the Nigeria Data Protection Act 2023.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto py-16">
      <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-6">
        Privacy Policy
      </h1>
      <p className="text-[color:var(--text-secondary)] mb-4">
        <strong>Last updated:</strong> January 2025 {/* TODO(client): confirm date before launch */}
      </p>
      <div className="prose prose-sm max-w-none text-[color:var(--text-secondary)] space-y-6">
        <p>
          ZAVÉRAYA (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;)
          operates the zaveraya.ng website. This policy explains how we collect,
          use and protect personal data under the Nigeria Data Protection Act
          2023 (NDPA).
        </p>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-medium text-[color:var(--text-primary)]">
          Data we collect
        </h2>
        <p>
          We collect only the data you voluntarily provide: your name, email
          address, phone number and event details when you contact us or submit
          an enquiry form. We also collect standard server logs (IP address,
          browser type, pages visited) for site security and performance.
        </p>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-medium text-[color:var(--text-primary)]">
          How we use it
        </h2>
        <p>
          We use your data solely to respond to your enquiries, plan and
          coordinate your event, and (with your consent) send updates about our
          services. We do not sell or share your data with third parties for
          advertising.
        </p>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-medium text-[color:var(--text-primary)]">
          Cookies
        </h2>
        <p>
          We use essential cookies to keep the site working. With your consent,
          we use analytics cookies to understand site usage. You can withdraw
          consent at any time by clearing your browser cookies.
        </p>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-medium text-[color:var(--text-primary)]">
          Your rights
        </h2>
        <p>
          Under the NDPA you have the right to access, correct or delete your
          personal data. Contact us at{" "}
          <a
            href="mailto:hello@zaveraya.ng"
            className="underline underline-offset-2 text-[color:var(--emerald)]"
          >
            hello@zaveraya.ng
          </a>{" "}
          to exercise these rights.
        </p>
        {/* TODO(client): legal review recommended before launch */}
      </div>
    </div>
  );
}
