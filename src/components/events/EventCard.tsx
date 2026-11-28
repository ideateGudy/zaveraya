"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EVENT_TYPE_META } from "@/config/site";
import { formatGuestRange, formatNaira } from "@/lib/format";
import type { EventItem, ImageRef } from "@/types";

interface EventCardProps {
  event: EventItem;
  onOpenLightbox: (images: ImageRef[], index: number, title: string) => void;
}

export function EventCard({ event, onOpenLightbox }: EventCardProps) {
  const cardImages = Object.values(event.images).flat();
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const count = cardImages.length;
  const activeImage = cardImages[activeIndex] ?? cardImages[0];
  const typeLabel = EVENT_TYPE_META[event.eventType].shortLabel;
  const priceLabel =
    event.startingFromNgn !== null
      ? `From ${formatNaira(event.startingFromNgn)}`
      : event.priceBand;

  const goPrev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const goNext = () => setActiveIndex((i) => (i + 1) % count);

  return (
    <article className="group flex flex-col rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] overflow-hidden transition-colors duration-200 hover:border-[color:var(--brass)]">
      {/* Multi-image stage with swipe, arrows, dots, and click-to-lightbox */}
      <div
        className="relative aspect-[4/3] w-full bg-[color:var(--band)] overflow-hidden select-none touch-pan-y"
        onPointerDown={(e) => {
          pointerStartX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (pointerStartX.current === null || count <= 1) return;
          const dx = e.clientX - pointerStartX.current;
          pointerStartX.current = null;
          if (Math.abs(dx) > 36) {
            if (dx < 0) goNext();
            else goPrev();
          }
        }}
      >
        {activeImage ? (
          <button
            type="button"
            onClick={() => onOpenLightbox(cardImages, activeIndex, event.title)}
            aria-label={`Open ${event.title} gallery (${activeIndex + 1} of ${count})`}
            className="relative block w-full h-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[color:var(--band-brass)]"
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </button>
        ) : null}

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label={`Previous image of ${event.title}`}
              className="absolute left-1.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[#06120D]/65 text-white hover:bg-[#06120D]/85 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label={`Next image of ${event.title}`}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[#06120D]/65 text-white hover:bg-[#06120D]/85 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--band-brass)]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Dot indicators (each 44px hit target) */}
            <div
              className="absolute bottom-1 left-1/2 -translate-x-1/2 z-10 flex items-center"
              role="group"
              aria-label={`${event.title} image selector`}
            >
              {cardImages.slice(0, 6).map((_, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveIndex(idx);
                    }}
                    aria-label={`View image ${idx + 1} of ${count}`}
                    aria-pressed={isActive}
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[color:var(--band-brass)] rounded-full"
                  >
                    <span
                      className={[
                        "block w-2 h-2 rounded-full transition-transform transition-opacity duration-200",
                        isActive
                          ? "scale-125 bg-[color:var(--band-brass)]"
                          : "bg-white/60 hover:bg-white",
                      ].join(" ")}
                    />
                  </button>
                );
              })}
            </div>
          </>
        ) : null}
      </div>

      {/* Card body: title links to detail page */}
      <div className="flex-1 flex flex-col p-5 sm:p-6 gap-2.5">
        <span className="text-xs uppercase tracking-[0.16em] text-[color:var(--brass-ink)] font-medium">
          {typeLabel}
        </span>

        <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium leading-snug text-[color:var(--ink)]">
          <Link
            href={`/events/${event.slug}`}
            className="inline-block py-1 hover:text-[color:var(--emerald-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
          >
            {event.title}
          </Link>
        </h3>

        <p className="text-sm text-[color:var(--ink-muted)] leading-relaxed line-clamp-2 flex-1">
          {event.summary}
        </p>

        <div className="pt-3 mt-1 border-t border-[color:var(--border)] flex items-center justify-between gap-2 text-xs text-[color:var(--ink-muted)]">
          <span>{formatGuestRange(event.guestMin, event.guestMax)}</span>
          <span className="font-medium text-[color:var(--brass-ink)] tabular-nums">
            {priceLabel}
          </span>
        </div>
      </div>
    </article>
  );
}
