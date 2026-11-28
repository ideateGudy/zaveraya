"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check } from "lucide-react";
import { EVENT_TYPES, EVENT_TYPE_META } from "@/config/site";
import { getStartingPriceByType } from "@/lib/events";
import { formatNaira } from "@/lib/format";
import { revealOnScroll } from "@/lib/reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const QUOTE_FACTORS = [
  "Guest count and seating geometry",
  "Venue proportions and load-in access",
  "Scale of custom installations and florals",
  "Lighting, rigging, and ceiling treatments",
  "Studio fabrication and on-site production days",
  "Delivery location (Lagos, Abuja, or destination)",
] as const;

export function PricingGuidanceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cleanup = revealOnScroll("[data-pricing-reveal]", {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
      });
      return cleanup;
    },
    { scope: sectionRef }
  );

  const whatsappUrl = buildWhatsAppUrl({ topic: "Pricing" });

  return (
    <section
      ref={sectionRef}
      id="pricing-guidance"
      aria-labelledby="pricing-heading"
      className="py-[var(--section-py)] bg-[color:var(--surface-elevated)] border-y border-[color:var(--border)] text-[color:var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: factors + diaspora note + CTA */}
          <div className="lg:col-span-6" data-pricing-reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
              Pricing guidance
            </p>
            <h2
              id="pricing-heading"
              className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)] mb-4"
            >
              What shapes your quote.
            </h2>
            <p className="text-base text-[color:var(--ink-muted)] leading-relaxed mb-6">
              Every brief is priced transparently after reviewing your room,
              timeline, and desired scale—never from a one-size-fits-all
              package.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {QUOTE_FACTORS.map((factor) => (
                <li
                  key={factor}
                  className="flex items-start gap-2.5 text-sm text-[color:var(--ink)]"
                >
                  <Check
                    className="w-4 h-4 mt-0.5 flex-shrink-0 text-[color:var(--emerald-ink)]"
                    aria-hidden="true"
                  />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>

            <p className="text-sm text-[color:var(--ink-muted)] leading-relaxed mb-8">
              Diaspora and destination events are welcome and quoted in{" "}
              <span className="font-medium text-[color:var(--ink)]">₦</span> or
              by agreement.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[48px] hover:opacity-90 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <span>Get a tailored quote on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Right column: starting-from bands per event type from catalogue */}
          {/* TODO(client): confirm all starting-from bands in src/data/events.ts */}
          <div
            className="lg:col-span-6 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 sm:p-8"
            data-pricing-reveal
          >
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium mb-2 text-[color:var(--ink)]">
              Guide starting bands
            </h3>
            <p className="text-sm text-[color:var(--ink-muted)] mb-6">
              Indicative starting figures from our catalogue. Final quotes depend
              on guest count, venue, and installation scope.
            </p>

            <dl className="divide-y divide-[color:var(--border)]">
              {EVENT_TYPES.map((type) => {
                const starting = getStartingPriceByType(type);
                const label = EVENT_TYPE_META[type].label;
                return (
                  <div
                    key={type}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <dt className="text-sm font-medium text-[color:var(--ink)]">
                      <Link
                        href={`/events?type=${type}`}
                        className="inline-flex items-center min-h-[44px] hover:text-[color:var(--emerald-ink)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
                      >
                        {label}
                      </Link>
                    </dt>
                    <dd className="text-sm font-medium text-[color:var(--brass-ink)] tabular-nums text-right">
                      {starting !== null
                        ? `From ${formatNaira(starting)}`
                        : "Enquire for pricing"}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
