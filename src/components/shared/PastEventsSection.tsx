"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { pastEvents } from "@/data/past-events";
import { revealOnScroll } from "@/lib/reveal";
import { Lightbox } from "@/components/ui/Lightbox";

export function PastEventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const allImages = pastEvents.map((p) => p.image);

  useGSAP(
    () => {
      const cleanup = revealOnScroll("[data-past-reveal]", {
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
      id="past-events"
      aria-labelledby="past-events-heading"
      className="py-[var(--section-py)] bg-[color:var(--surface-elevated)] border-y border-[color:var(--border)] text-[color:var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 md:mb-12" data-past-reveal>
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--brass-ink)] font-medium mb-3">
            Selected commissions
          </p>
          <h2
            id="past-events-heading"
            className="font-[family-name:var(--font-display)] font-medium leading-[1.08] tracking-tight text-[length:var(--text-2xl)] mb-3"
          >
            Rooms staged across Nigeria.
          </h2>
          <p className="text-base text-[color:var(--ink-muted)] leading-relaxed">
            A calm look at recent commissions—from grand hotel ballrooms to
            private residence dinners and tribute halls.
          </p>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          data-past-reveal
        >
          {pastEvents.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title} photograph`}
              className="group text-left rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] overflow-hidden transition-colors hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <div className="relative aspect-[4/3] w-full bg-[color:var(--band)] overflow-hidden">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 right-3 rounded-full bg-[#06120D]/75 border border-white/20 px-2.5 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-sm">
                  3D view
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[color:var(--ink-muted)]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-xs text-[color:var(--ink-muted)] text-center">
          Event photography is shown with the client&apos;s permission.
        </p>
      </div>

      <Lightbox
        open={lightboxIndex !== null}
        images={allImages}
        initialIndex={lightboxIndex ?? 0}
        title="Selected commissions"
        enable3D
        onClose={() => setLightboxIndex(null)}
      />
    </section>
  );
}
