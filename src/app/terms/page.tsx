import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Booking Terms",
  description:
    "ZAVÉRAYA booking terms and conditions for event decoration and production services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto w-full">
      <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
        Legal
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-medium mb-4 text-[color:var(--ink)]">
        Booking Terms &amp; Conditions
      </h1>
      <p className="text-sm text-[color:var(--ink-muted)] mb-8">
        <strong>Last updated:</strong> November 2026 ·{" "}
        {/* TODO(client): legal review required before launch */}
        <span>Draft pending legal counsel review before launch.</span>
      </p>

      <div className="space-y-8 text-sm sm:text-base text-[color:var(--ink-muted)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            1. Enquiries versus confirmed bookings
          </h2>
          <p>
            Submitting an enquiry or requesting a discovery call does not
            reserve an event date. A date is confirmed only when an itemised
            quote is approved in writing and the booking deposit has cleared.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            2. Deposits &amp; payment schedule
          </h2>
          {/* TODO(client): confirm exact deposit percentage and payment milestones */}
          <p>
            A non-refundable booking deposit (typically 50% of the agreed quote)
            secures your date and begins studio fabrication. The remaining
            balance is due 14 days prior to load-in. International and diaspora
            bookings may be settled in ₦ or by written agreement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            3. Cancellations &amp; postponements
          </h2>
          {/* TODO(client): confirm cancellation and postponement windows */}
          <p>
            Cancellations made more than 30 days before the event date forfeit
            the booking deposit only. Cancellations within 30 days of the event
            date may be subject to full production costs already incurred.
            Postponements are subject to studio availability.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            4. Third-party venues &amp; vendors
          </h2>
          <p>
            Clients are responsible for ensuring timely venue load-in and strike
            access, electrical supply, and venue permissions. {siteConfig.brandName}{" "}
            is not liable for delays caused by third-party vendors or venue
            access restrictions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            5. Damage &amp; liability
          </h2>
          <p>
            All hired structures, drapery, brassware, lighting rigs, and
            vessels remain the property of {siteConfig.brandName}. Clients are
            responsible for loss or damage caused by guests or third parties
            during the event.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            6. Photography consent
          </h2>
          <p>
            Unless an event is marked private at booking, {siteConfig.brandName}{" "}
            may photograph the finished room before guests arrive for portfolio
            use, with client details kept confidential.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)]">
            7. Force majeure &amp; governing law
          </h2>
          <p>
            Neither party is liable for failure to perform due to events beyond
            reasonable control (force majeure). These terms are governed by the
            laws of the Federal Republic of Nigeria.
          </p>
        </section>

        <p className="text-xs text-[color:var(--ink-muted)] pt-4 border-t border-[color:var(--border)]">
          Questions? Email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center min-h-[44px] underline text-[color:var(--emerald-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
