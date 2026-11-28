import { GUEST_BAND_META } from "@/config/site";
import { events } from "@/data/events";
import type { EventItem, EventType, GuestBand, PaletteFamily } from "@/types";

export interface EventFilterParams {
  eventType?: EventType | "all";
  paletteFamily?: PaletteFamily | "all";
  guestBand?: GuestBand | "all";
  query?: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  totalPages: number;
  perPage: number;
}

export function filterEvents(
  { eventType, paletteFamily, guestBand, query }: EventFilterParams = {},
  source: EventItem[] = events,
): EventItem[] {
  const q = query?.trim().toLowerCase() ?? "";
  const band = guestBand && guestBand !== "all" ? GUEST_BAND_META[guestBand] : null;

  return source.filter((item) => {
    if (eventType && eventType !== "all" && item.eventType !== eventType) return false;
    if (paletteFamily && paletteFamily !== "all" && item.paletteFamily !== paletteFamily) {
      return false;
    }
    if (band && (item.guestMax < band.min || item.guestMin > band.max)) return false;
    if (q) {
      const haystack = [
        item.title,
        item.summary,
        item.paletteFamily,
        ...item.palette,
        ...item.florals,
        ...item.lighting,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function paginate<T>(
  items: T[],
  page = 1,
  perPage = 9,
): PaginatedResult<T> {
  const safePerPage = Math.max(1, perPage);
  const totalPages = Math.max(1, Math.ceil(items.length / safePerPage));
  const safePage = Math.min(Math.max(1, Math.floor(page)), totalPages);
  const start = (safePage - 1) * safePerPage;

  return {
    items: items.slice(start, start + safePerPage),
    total: items.length,
    page: safePage,
    totalPages,
    perPage: safePerPage,
  };
}

export function getFeaturedEvents(source: EventItem[] = events): EventItem[] {
  return source.filter((item) => item.featured);
}

export function getEventBySlug(slug: string, source: EventItem[] = events): EventItem | undefined {
  return source.find((item) => item.slug === slug);
}

export function getEventCountByType(type: EventType, source: EventItem[] = events): number {
  return source.filter((item) => item.eventType === type).length;
}

export function getStartingPriceByType(
  type: EventType,
  source: EventItem[] = events,
): number | null {
  const prices = source
    .filter((item) => item.eventType === type && item.startingFromNgn !== null)
    .map((item) => item.startingFromNgn as number);
  return prices.length > 0 ? Math.min(...prices) : null;
}
