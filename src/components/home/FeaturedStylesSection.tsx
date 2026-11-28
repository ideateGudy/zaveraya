"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { getFeaturedEvents } from "@/lib/events";
import { revealOnScroll } from "@/lib/reveal";
import { EventCard } from "@/components/events/EventCard";
import { Lightbox } from "@/components/ui/Lightbox";
import type { ImageRef } from "@/types";

export function FeaturedStylesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = getFeaturedEvents();
  const [lightboxState, setLightboxState] = useState<{
    open: boolean;
    images: ImageRef[];
    index: number;
    title: string;
  }>({ open: false, images: [], index: 0, title: "" });

  useGSAP(
    () => {
      const cleanup = revealOnScroll("[data-featured-reveal]", {
        y: 20,
        duration: 0.6,
        stagger: 0.06,
      });
      return cleanup;
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="featured-styles"
      aria-labelledby="featured-styles-heading"
      className="py-[var(--section-py)] bg-[color:var(--surface)] text-[color:var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 md:mb-12"
          data-featured-reveal
        >
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
              Featured styles
            </p>
            <h2
              id="featured-styles-heading"
              className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)]"
            >
              Signature rooms from our catalogue.
            </h2>
          </div>

          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] transition-colors whitespace-nowrap self-start sm:self-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
          >
            <span>View all styles</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-featured-reveal
        >
          {featured.map((event) => (
            <EventCard
              key={event.slug}
              event={event}
              onOpenLightbox={(images, index, title) =>
                setLightboxState({ open: true, images, index, title })
              }
            />
          ))}
        </div>
      </div>

      <Lightbox
        open={lightboxState.open}
        images={lightboxState.images}
        initialIndex={lightboxState.index}
        title={lightboxState.title}
        onClose={() => setLightboxState((s) => ({ ...s, open: false }))}
      />
    </section>
  );
}
