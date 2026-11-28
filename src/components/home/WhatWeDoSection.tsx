"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Compass, Flower2, Lightbulb, Sparkles } from "lucide-react";
import { revealOnScroll } from "@/lib/reveal";

const CAPABILITIES = [
  {
    title: "Event architecture and staging",
    description:
      "Custom-built backdrops, ceremony pavilions, stage panelling, and spatial zoning proportioned for your venue.",
    Icon: Compass,
  },
  {
    title: "Floral and spatial design",
    description:
      "Fresh botanical installations, suspended canopies, aisle meadows, and sculptural arrangements composed for the room.",
    Icon: Flower2,
  },
  {
    title: "Lighting and ceilings",
    description:
      "Warm pin-spots, architectural uplighting, overhead drapery, chandeliers, and dimmable ambience tuned for every hour.",
    Icon: Lightbulb,
  },
  {
    title: "Styling and tablescapes",
    description:
      "Coordinated linens, charger plates, glassware, brassware, candlelight, and printed menus laid with quiet precision.",
    Icon: Sparkles,
  },
] as const;

export function WhatWeDoSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cleanup = revealOnScroll("[data-whatwedo-reveal]", {
        y: 20,
        duration: 0.6,
        stagger: 0.08,
      });
      return cleanup;
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="what-we-do"
      aria-labelledby="what-we-do-heading"
      className="py-[var(--section-py)] bg-[color:var(--surface-elevated)] border-y border-[color:var(--border)] text-[color:var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5" data-whatwedo-reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
              What we do
            </p>
            <h2
              id="what-we-do-heading"
              className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)] mb-5"
            >
              Designed, built, and struck in-house.
            </h2>
            <p className="text-base text-[color:var(--ink-muted)] leading-relaxed mb-8">
              Every structure, floral installation, and lighting rig comes from
              our own workshop—never pieced together from mismatched rentals.
              Our production crew manages site survey, fabrication, overnight
              installation, live event support, and next-morning strike so your
              room is transformed without disruption.
            </p>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[44px] hover:opacity-90 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <span>See our styles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Right 2x2 capability grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {CAPABILITIES.map(({ title, description, Icon }) => (
              <div
                key={title}
                data-whatwedo-reveal
                className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 flex flex-col gap-3"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[color:var(--surface-muted)] text-[color:var(--emerald-ink)]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium leading-snug text-[color:var(--ink)]">
                  {title}
                </h3>
                <p className="text-sm text-[color:var(--ink-muted)] leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
