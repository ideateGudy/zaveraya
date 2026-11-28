"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Calendar } from "lucide-react";
import { revealOnScroll } from "@/lib/reveal";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function CtaBandSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cleanup = revealOnScroll("[data-ctaband-reveal]", {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
      });
      return cleanup;
    },
    { scope: sectionRef }
  );

  const whatsappUrl = buildWhatsAppUrl({ topic: "Event enquiry" });

  return (
    <section
      ref={sectionRef}
      id="cta-band"
      aria-labelledby="cta-band-heading"
      className="py-[var(--section-py)] bg-[color:var(--band)] text-[color:var(--band-ink)] border-b border-[color:var(--band-border)]"
    >
      <div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        data-ctaband-reveal
      >
        <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--band-brass)] font-medium mb-3">
          Start the conversation
        </p>
        <h2
          id="cta-band-heading"
          className="font-[family-name:var(--font-display)] font-medium leading-[1.06] tracking-tight text-[length:var(--text-2xl)] mb-5 text-[color:var(--band-ink)]"
        >
          Tell us about your occasion
        </h2>
        <p className="text-base sm:text-lg text-[color:var(--band-ink-muted)] max-w-2xl mx-auto mb-9 leading-relaxed">
          Share your date, venue, and guest scale for an itemised concept and
          quote—whether you are planning in Lagos, Abuja, or from abroad.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[color:var(--emerald)] text-white text-sm font-medium min-h-[48px] w-full sm:w-auto hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Plan your occasion on WhatsApp</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <Link
            href="/contact?intent=discovery-call"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-[color:var(--band-ink)]/40 text-[color:var(--band-ink)] text-sm font-medium min-h-[48px] w-full sm:w-auto hover:border-[color:var(--band-brass)] hover:text-[color:var(--band-brass)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Book a Discovery Call</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
