"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import {
  EVENT_TYPES,
  EVENT_TYPE_META,
  GUEST_BAND_META,
  PALETTE_FAMILIES,
} from "@/config/site";
import { filterEvents, paginate } from "@/lib/events";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { EventCard } from "@/components/events/EventCard";
import { Lightbox } from "@/components/ui/Lightbox";
import type { EventType, GuestBand, ImageRef, PaletteFamily } from "@/types";

const GUEST_BANDS = Object.keys(GUEST_BAND_META) as GuestBand[];

export function EventsCatalogue() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const gridTopRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    open: boolean;
    images: ImageRef[];
    index: number;
    title: string;
  }>({ open: false, images: [], index: 0, title: "" });

  // Parse URL params safely
  const rawType = searchParams.get("type");
  const activeType: EventType | "all" =
    rawType && (EVENT_TYPES as string[]).includes(rawType)
      ? (rawType as EventType)
      : "all";

  const rawPalette = searchParams.get("palette");
  const activePalette: PaletteFamily | "all" =
    rawPalette && (PALETTE_FAMILIES as string[]).includes(rawPalette)
      ? (rawPalette as PaletteFamily)
      : "all";

  const rawGuests = searchParams.get("guests");
  const activeGuests: GuestBand | "all" =
    rawGuests && (GUEST_BANDS as string[]).includes(rawGuests)
      ? (rawGuests as GuestBand)
      : "all";

  const activeQuery = searchParams.get("q") ?? "";
  const rawPage = Number(searchParams.get("page") ?? "1");
  const activePage = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1;

  const updateParams = (
    updates: Record<string, string | null>,
    scrollToGrid = false
  ) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [k, v] of Object.entries(updates)) {
      if (!v || v === "all") next.delete(k);
      else next.set(k, v);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });

    if (scrollToGrid && gridTopRef.current) {
      gridTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const filtered = useMemo(
    () =>
      filterEvents({
        eventType: activeType,
        paletteFamily: activePalette,
        guestBand: activeGuests,
        query: activeQuery,
      }),
    [activeType, activePalette, activeGuests, activeQuery]
  );

  const paginated = useMemo(() => paginate(filtered, activePage, 9), [filtered, activePage]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!gridRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      gridRef.current,
      { opacity: 0.65 },
      { opacity: 1, duration: 0.25, ease: "power2.out", overwrite: "auto" }
    );
  }, [activeType, activePalette, activeGuests, activeQuery, activePage]);

  const hasActiveFilters =
    activeType !== "all" ||
    activePalette !== "all" ||
    activeGuests !== "all" ||
    activeQuery.trim() !== "";

  const clearFilters = () => {
    router.replace(pathname, { scroll: false });
  };

  return (
    <div>
      {/* Primary event type pills */}
      <div className="flex flex-wrap items-center gap-2 mb-5" role="group" aria-label="Filter by occasion">
        <button
          type="button"
          aria-pressed={activeType === "all"}
          onClick={() => updateParams({ type: null, page: null })}
          className={[
            "px-4 py-2 rounded-full text-sm font-medium min-h-[44px] transition-colors",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
            activeType === "all"
              ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
              : "border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
          ].join(" ")}
        >
          All occasions
        </button>

        {EVENT_TYPES.map((type) => {
          const isPressed = activeType === type;
          return (
            <button
              key={type}
              type="button"
              aria-pressed={isPressed}
              onClick={() => updateParams({ type, page: null })}
              className={[
                "px-4 py-2 rounded-full text-sm font-medium min-h-[44px] transition-colors",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
                isPressed
                  ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
                  : "border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
              ].join(" ")}
            >
              {EVENT_TYPE_META[type].shortLabel}
            </button>
          );
        })}
      </div>

      {/* Mobile secondary filters toggle */}
      <div className="flex items-center justify-between gap-3 md:hidden mb-4">
        <button
          type="button"
          aria-expanded={mobileFiltersOpen}
          aria-controls="secondary-filters"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface-elevated)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
        >
          <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          <span>Filters</span>
        </button>

        {hasActiveFilters ? (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-[color:var(--emerald-ink)] hover:underline min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)] rounded-sm"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Clear filters</span>
          </button>
        ) : null}
      </div>

      {/* Collapsible secondary row: Palette, Guest size, Search */}
      <div
        id="secondary-filters"
        className={[
          mobileFiltersOpen ? "grid" : "hidden md:grid",
          "grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 mb-6 p-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)]",
        ].join(" ")}
      >
        {/* Palette select */}
        <div className="md:col-span-3">
          <label
            htmlFor="filter-palette"
            className="block text-xs uppercase tracking-[0.14em] text-[color:var(--ink-muted)] mb-1.5"
          >
            Palette
          </label>
          <select
            id="filter-palette"
            value={activePalette}
            onChange={(e) =>
              updateParams({
                palette: e.target.value === "all" ? null : e.target.value,
                page: null,
              })
            }
            className="w-full min-h-[44px] px-3 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
          >
            <option value="all">All palettes</option>
            {PALETTE_FAMILIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Guest size select */}
        <div className="md:col-span-3">
          <label
            htmlFor="filter-guests"
            className="block text-xs uppercase tracking-[0.14em] text-[color:var(--ink-muted)] mb-1.5"
          >
            Guest count
          </label>
          <select
            id="filter-guests"
            value={activeGuests}
            onChange={(e) =>
              updateParams({
                guests: e.target.value === "all" ? null : e.target.value,
                page: null,
              })
            }
            className="w-full min-h-[44px] px-3 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
          >
            <option value="all">Any guest count</option>
            {GUEST_BANDS.map((band) => (
              <option key={band} value={band}>
                {GUEST_BAND_META[band].label}
              </option>
            ))}
          </select>
        </div>

        {/* Search input */}
        <div className="sm:col-span-2 md:col-span-4">
          <label
            htmlFor="filter-search"
            className="block text-xs uppercase tracking-[0.14em] text-[color:var(--ink-muted)] mb-1.5"
          >
            Search styles
          </label>
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--ink-muted)] pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="filter-search"
              type="search"
              value={activeQuery}
              onChange={(e) =>
                updateParams({
                  q: e.target.value.trim() ? e.target.value : null,
                  page: null,
                })
              }
              placeholder="Search florals, colours, lighting..."
              className="w-full min-h-[44px] pl-9 pr-3 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-sm text-[color:var(--ink)] placeholder:text-[color:var(--ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            />
          </div>
        </div>

        {/* Desktop clear button */}
        <div className="hidden md:flex md:col-span-2 items-end justify-end">
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[color:var(--border)] text-sm font-medium text-[color:var(--ink)] hover:border-[color:var(--brass)] min-h-[44px] w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Clear</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Result count line */}
      <div
        ref={gridTopRef}
        className="flex items-center justify-between gap-4 mb-6 scroll-mt-24"
      >
        <p aria-live="polite" className="text-sm text-[color:var(--ink-muted)]">
          Showing{" "}
          <span className="font-medium text-[color:var(--ink)]">
            {paginated.total}
          </span>{" "}
          {paginated.total === 1 ? "style" : "styles"}
          {paginated.totalPages > 1
            ? ` · Page ${paginated.page} of ${paginated.totalPages}`
            : ""}
        </p>
      </div>

      {/* Grid or Empty State */}
      {paginated.items.length === 0 ? (
        <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-elevated)] p-10 text-center max-w-xl mx-auto my-8">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[color:var(--ink)] mb-2">
            No matching styles in this view
          </h2>
          <p className="text-sm text-[color:var(--ink-muted)] mb-6 leading-relaxed">
            Try clearing one of your filters, or send us your brief directly—our
            studio stages custom rooms beyond what is listed here.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={clearFilters}
              className="px-6 py-3 rounded-full border border-[color:var(--border)] text-sm font-medium min-h-[44px] text-[color:var(--ink)] hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              Clear filters
            </button>
            <a
              href={buildWhatsAppUrl({ topic: "Custom style enquiry" })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[color:var(--emerald)] text-[color:var(--emerald-on)] text-sm font-medium min-h-[44px] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
            >
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        <div
          ref={gridRef}
          id="events-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {paginated.items.map((event) => (
            <EventCard
              key={event.slug}
              event={event}
              onOpenLightbox={(images, index, title) =>
                setLightboxState({ open: true, images, index, title })
              }
            />
          ))}
        </div>
      )}

      {/* Accessible Pagination */}
      {paginated.totalPages > 1 ? (
        <nav
          aria-label="Catalogue pagination"
          className="mt-12 flex items-center justify-center gap-2"
        >
          <button
            type="button"
            disabled={paginated.page <= 1}
            onClick={() =>
              updateParams({ page: String(paginated.page - 1) }, true)
            }
            className="px-4 py-2 rounded-full border border-[color:var(--border)] text-sm font-medium min-h-[44px] min-w-[44px] text-[color:var(--ink)] disabled:opacity-40 hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
          >
            Previous
          </button>

          {Array.from({ length: paginated.totalPages }, (_, i) => i + 1).map(
            (pageNum) => {
              const isCurrent = pageNum === paginated.page;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() =>
                    updateParams(
                      { page: pageNum === 1 ? null : String(pageNum) },
                      true
                    )
                  }
                  className={[
                    "min-w-[44px] min-h-[44px] rounded-full text-sm font-medium transition-colors",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]",
                    isCurrent
                      ? "bg-[color:var(--emerald)] text-[color:var(--emerald-on)]"
                      : "border border-[color:var(--border)] text-[color:var(--ink)] hover:border-[color:var(--brass)]",
                  ].join(" ")}
                >
                  {pageNum}
                </button>
              );
            }
          )}

          <button
            type="button"
            disabled={paginated.page >= paginated.totalPages}
            onClick={() =>
              updateParams({ page: String(paginated.page + 1) }, true)
            }
            className="px-4 py-2 rounded-full border border-[color:var(--border)] text-sm font-medium min-h-[44px] min-w-[44px] text-[color:var(--ink)] disabled:opacity-40 hover:border-[color:var(--brass)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--focus)]"
          >
            Next
          </button>
        </nav>
      ) : null}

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
