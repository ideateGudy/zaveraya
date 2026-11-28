export type EventType =
  | "weddings"
  | "corporate-launches"
  | "birthdays-private-dinners"
  | "naming-graduations"
  | "funerals-memorials";

export type PaletteFamily =
  | "Emerald & Ivory"
  | "Gold & Brass"
  | "White & Sage"
  | "Blush & Rose"
  | "Midnight & Brass"
  | "Monochrome";

export type GuestBand = "intimate" | "medium" | "large" | "grand";

export type PhotoCategory =
  | "stage-focal"
  | "tablescapes"
  | "florals"
  | "lighting-ceiling"
  | "entrance-details";

export interface ImageRef {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface EventItem {
  slug: string;
  title: string;
  eventType: EventType;
  summary: string;
  description: [string, string];
  paletteFamily: PaletteFamily;
  palette: string[];
  florals: string[];
  lighting: string[];
  guestMin: number;
  guestMax: number;
  startingFromNgn: number | null;
  priceBand: string;
  featured: boolean;
  images: Record<PhotoCategory, ImageRef[]>;
  whatsappTopic: string;
}

export interface Review {
  id: string;
  name: string;
  eventType: EventType;
  occasionLabel: string;
  quote: string;
  rating: number;
  dateLabel: string;
  isPlaceholder: true;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  summary: string;
}

export interface PastEvent {
  id: string;
  title: string;
  eventType: EventType;
  venueType: string;
  guestScale: string;
  season: string;
  image: ImageRef;
  caption: string;
  isPlaceholder: true;
}

export interface StudioOption {
  id: string;
  label: string;
  description: string;
}

export interface StudioPaletteOption extends StudioOption {
  swatches: [string, string, string];
}

export interface StudioOptions {
  occasions: StudioOption[];
  palettes: StudioPaletteOption[];
  floralStyles: StudioOption[];
  lightingMoods: StudioOption[];
  layouts: StudioOption[];
}

export interface StudioSelection {
  occasion: EventType;
  palette: string;
  floralStyle: string;
  lightingMood: string;
  layout: string;
}
