import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Terms",
  description:
    "ZAVÉRAYA booking terms and conditions for event decoration and production services.",
};

export default function TermsPage() {
  return (
    <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto py-16">
      <h1 className="font-[var(--font-cormorant)] text-4xl md:text-5xl font-medium mb-6">
        Booking Terms &amp; Conditions
      </h1>
      <p className="text-[color:var(--text-secondary)] mb-4">
        <strong>Last updated:</strong> January 2025 {/* TODO(client): confirm date before launch */}
      </p>
      <div className="prose prose-sm max-w-none text-[color:var(--text-secondary)] space-y-6">
        <p>
          These terms govern all event decoration and production bookings with
          ZAVÉRAYA. By confirming a booking with us, you agree to these terms.
        </p>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-medium text-[color:var(--text-primary)]">
          Booking &amp; deposit
        </h2>
        <p>
          A non-refundable deposit of 50% of the agreed total is required to
          secure your date. The balance is due 14 days before the event date.
          {/* TODO(client): confirm deposit percentage and payment schedule */}
        </p>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-medium text-[color:var(--text-primary)]">
          Cancellations
        </h2>
        <p>
          Cancellations made more than 30 days before the event date forfeit
          the deposit only. Cancellations within 30 days of the event date
          forfeit the full booking amount.
          {/* TODO(client): confirm cancellation policy */}
        </p>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-medium text-[color:var(--text-primary)]">
          Changes to scope
        </h2>
        <p>
          Amendments to the agreed scope of work must be requested at least 14
          days before the event. Additional charges may apply for late changes
          or additions.
        </p>
        <h2 className="font-[var(--font-cormorant)] text-2xl font-medium text-[color:var(--text-primary)]">
          Limitation of liability
        </h2>
        <p>
          ZAVÉRAYA is not liable for delays or failures caused by circumstances
          beyond our reasonable control, including force majeure events, venue
          access restrictions, or supplier failures.
          {/* TODO(client): legal review recommended before launch */}
        </p>
        <p className="text-xs text-[color:var(--text-secondary)]">
          For questions, contact us at{" "}
          <a
            href="mailto:hello@zaveraya.ng"
            className="underline underline-offset-2 text-[color:var(--emerald)]"
          >
            hello@zaveraya.ng
          </a>
          .
        </p>
      </div>
    </div>
  );
}
