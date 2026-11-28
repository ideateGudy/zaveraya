"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Calendar, Check, Images } from "lucide-react";
import { EVENT_TYPE_META } from "@/config/site";
import { formatGuestRange, formatNaira } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Lightbox } from "@/components/ui/Lightbox";
import { ExploreStyleModal } from "@/components/events/ExploreStyleModal";
import { EventCard } from "@/components/events/EventCard";
import type { EventItem, ImageRef } from "@/types";

interface EventDetailClientProps {
  event: EventItem;
  related: EventItem[];
}

export function EventDetailClient({ event, related }: EventDetailClientProps) {
  const allImages = Object.values(event.images).flat();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    open: boolean;
    images: ImageRef[];
    index: number;
    title: string;
  }>({ open: false, images: [], index: 0, title: "" });

  const leadImage = allImages[selectedIndex] ?? allImages[0];
  const typeMeta = EVENT_TYPE_META[event.eventType];
  const priceDisplay =
    event.startingFromNgn !== null
      ? `From ${formatNaira(event.startingFromNgn)}`
      : event.priceBand;

  const whatsappUrl = buildWhatsAppUrl({
    topic: event.whatsappTopic,
    details: {
      Style: event.title,
      Occasion: typeMeta.label,
      Guests: formatGuestRange(event.guestMin, event.guestMax),
    },
  });

  return (
    <div className="pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[color:var(--ink-muted)]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link
              href="/events"
              className="inline-flex items-center min-h-[44px] hover:text-[color:var(--emerald-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
            >
              Events
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/events?type=${event.eventType}`}
              className="inline-flex items-center min-h-[44px] hover:text-[color:var(--emerald-ink)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
            >
              {typeMeta.shortLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-[color:var(--ink)] font-medium">
            {event.title}
          </li>
        </ol>
      </nav>

      {/* Main 2-column detail layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: Gallery + Explore button */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {leadImage ? (
            <button
              type="button"
              onClick={() =>
                setLightboxState({
                  open: true,
                  images: allImages,
                  index: selectedIndex,
                  title: event.title,
                })
              }
              aria-label={`Open ${event.title} full gallery`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--band)] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <Image
                src={leadImage.src}
                alt={leadImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
            </button>
          ) : null}

          {/* Thumbnails */}
          {allImages.length > 1 ? (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2.5">
              {allImages.slice(0, 6).map((img, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`Select image ${idx + 1}`}
                    aria-pressed={isSelected}
                    className={[
                      "relative aspect-[4/3] min-h-[44px] overflow-hidden rounded-lg border transition-all",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
                      isSelected
                        ? "border-[color:var(--emerald)] ring-2 ring-[color:var(--emerald)]/30"
                        : "border-[color:var(--border)] opacity-75 hover:opacity-100",
                    ].join(" ")}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          ) : null}

          <div className="flex items-center justify-between gap-4 pt-1">
            <button
              type="button"
              onClick={() => setExploreOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <Images className="w-4 h-4 text-[color:var(--brass-ink)]" aria-hidden="true" />
              <span>Explore this style</span>
            </button>

            <span className="text-xs text-[color:var(--ink-muted)]">
              Event photography is shown with the client&apos;s permission.
            </span>
          </div>
        </div>

        {/* Right: Title, summary, key facts, description, feature checklist, CTAs */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--brass-ink)] font-medium mb-2">
              {typeMeta.label}
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium leading-[1.08] tracking-tight text-[color:var(--ink)] mb-4">
              {event.title}
            </h1>
            <p className="text-base text-[color:var(--ink-muted)] leading-relaxed">
              {event.summary}
            </p>
          </div>

          {/* Key facts card */}
          <dl className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] p-5 divide-y divide-[color:var(--border)] text-sm">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[color:var(--ink-muted)]">Guest range</dt>
              <dd className="font-medium text-[color:var(--ink)] text-right">
                {formatGuestRange(event.guestMin, event.guestMax)}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[color:var(--ink-muted)]">Palette</dt>
              <dd className="font-medium text-[color:var(--ink)] text-right">
                {event.palette.join(" · ")}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[color:var(--ink-muted)]">Guide investment</dt>
              <dd className="font-medium text-[color:var(--brass-ink)] text-right tabular-nums">
                {priceDisplay}
              </dd>
            </div>
          </dl>

          {/* Clean feature checklist (no photo clutter) */}
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)] mb-3">
              Included in this direction
            </h2>
            <ul className="space-y-2.5 text-sm text-[color:var(--ink)]">
              {[...event.florals, ...event.lighting].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check
                    className="w-4 h-4 mt-0.5 flex-shrink-0 text-[color:var(--emerald-ink)]"
                    aria-hidden="true"
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Two-paragraph description */}
          <div className="space-y-4 text-sm sm:text-base text-[color:var(--ink-muted)] leading-relaxed">
            <p>{event.description[0]}</p>
            <p>{event.description[1]}</p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[48px] hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <span>Enquire about this style</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact?intent=discovery-call"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-sm font-medium min-h-[48px] text-[color:var(--ink)] hover:border-[color:var(--brass)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>Book a Discovery Call</span>
            </Link>
          </div>
        </div>
      </div>

      {/* More from this occasion */}
      {related.length > 0 ? (
        <section
          aria-labelledby="related-styles-heading"
          className="mt-20 pt-14 border-t border-[color:var(--border)]"
        >
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--brass-ink)] font-medium mb-2">
                Related styles
              </p>
              <h2
                id="related-styles-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-medium text-[color:var(--ink)]"
              >
                More from {typeMeta.label}
              </h2>
            </div>
            <Link
              href={`/events?type=${event.eventType}`}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2 whitespace-nowrap text-sm font-medium text-[color:var(--emerald-ink)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <EventCard
                key={item.slug}
                event={item}
                onOpenLightbox={(images, index, title) =>
                  setLightboxState({ open: true, images, index, title })
                }
              />
            ))}
          </div>
        </section>
      ) : null}

      <ExploreStyleModal
        open={exploreOpen}
        onClose={() => setExploreOpen(false)}
        title={event.title}
        imagesByCategory={event.images}
        onOpenLightbox={(images, index, title) =>
          setLightboxState({ open: true, images, index, title })
        }
      />

      <Lightbox
        open={lightboxState.open}
        images={lightboxState.images}
        initialIndex={lightboxState.index}
        title={lightboxState.title}
        onClose={() => setLightboxState((s) => ({ ...s, open: false }))}
      />
    </div>
  );
}
