import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach ZAVÉRAYA by WhatsApp, email or book a discovery call to discuss your upcoming event.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="max-w-2xl mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
          Get in touch
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-medium tracking-tight mb-4 text-[color:var(--ink)]">
          Plan your occasion with us
        </h1>
        <p className="text-base text-[color:var(--ink-muted)] leading-relaxed">
          Share your date, venue, and scale for an itemised quote, or request a
          short discovery call with our production team.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-sm text-[color:var(--ink-muted)]">
            Loading contact form…
          </div>
        }
      >
        <ContactClient />
      </Suspense>
    </div>
  );
}
