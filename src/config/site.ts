import type { EventType, GuestBand, PaletteFamily, PhotoCategory } from "@/types";

export const siteConfig = {
  brandName: "ZAVÉRAYA",
  tagline: "Every occasion, beautifully staged.",
  description:
    "Event decoration and production studio in Lagos and Abuja for weddings, corporate galas, private dinners, milestones, and memorials.",
  domain: "zaveraya.ng", // TODO(client): confirm live production domain
  url: "https://zaveraya.ng", // TODO(client): confirm live production URL
  whatsappNumber: "+2349033069636",
  whatsappDisplay: "+234 903 306 9636",
  whatsappDigits: "2349033069636",
  phone: "+2349033069636",
  phoneDisplay: "+234 903 306 9636",
  email: "hello@zaveraya.ng", // TODO(client): confirm studio email
  address: "Victoria Island, Lagos & Maitama, Abuja", // TODO(client): confirm studio street address
  hours: "Monday – Saturday, 9:00 AM – 6:00 PM WAT", // TODO(client): confirm studio hours
  socials: {
    instagram: "https://instagram.com/zaveraya.ng", // TODO(client)
    instagramHandle: "@zaveraya.ng", // TODO(client)
    pinterest: "https://pinterest.com/zaveraya_ng", // TODO(client)
    tiktok: "https://tiktok.com/@zaveraya.ng", // TODO(client)
  },
  reviews: {
    googleReviewUrl: "https://g.page/r/zaveraya-ng/review", // TODO(client): replace with real Google review link
    rating: 4.9, // TODO(client): replace with verified Google rating
    reviewCount: 48, // TODO(client): replace with verified Google review count
  },
  discoveryCallUrl: "https://calendly.com/zaveraya-ng/discovery-call", // TODO(client): replace with real Calendly URL
  serviceAreaStrip: "Lagos • Abuja • Destination & Diaspora",
  navItems: [
    { label: "Home", href: "/" },
    { label: "Events", href: "/events" },
    { label: "Studio", href: "/studio" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const EVENT_TYPE_META: Record<
  EventType,
  { label: string; shortLabel: string; description: string }
> = {
  weddings: {
    label: "Weddings",
    shortLabel: "Weddings",
    description:
      "Ceremony pavilions, reception ballrooms, and cohesive floral architecture.",
  },
  "corporate-launches": {
    label: "Corporate & Product Launches",
    shortLabel: "Corporate",
    description:
      "Brand-aligned stages, gala dining, and architectural lighting for executive evenings.",
  },
  "birthdays-private-dinners": {
    label: "Birthdays & Private Dinners",
    shortLabel: "Private Dinners",
    description:
      "Intimate tablescapes, candlelit lounges, and tailored milestone rooms.",
  },
  "naming-graduations": {
    label: "Naming Ceremonies & Graduations",
    shortLabel: "Milestones",
    description:
      "Warm family gatherings staged with refined florals and welcoming seating.",
  },
  "funerals-memorials": {
    label: "Funerals & Memorials",
    shortLabel: "Memorials",
    description:
      "Quiet, dignified floral tributes and calm reception rooms held with care.",
  },
};

export const EVENT_TYPES: EventType[] = [
  "weddings",
  "corporate-launches",
  "birthdays-private-dinners",
  "naming-graduations",
  "funerals-memorials",
];

export const PALETTE_FAMILIES: PaletteFamily[] = [
  "Emerald & Ivory",
  "Gold & Brass",
  "White & Sage",
  "Blush & Rose",
  "Midnight & Brass",
  "Monochrome",
];

export const GUEST_BAND_META: Record<
  GuestBand,
  { label: string; min: number; max: number }
> = {
  intimate: { label: "Intimate (under 60)", min: 0, max: 59 },
  medium: { label: "Medium (60–200)", min: 60, max: 200 },
  large: { label: "Large (200–500)", min: 200, max: 500 },
  grand: { label: "Grand (500+)", min: 500, max: Number.POSITIVE_INFINITY },
};

export const PHOTO_CATEGORY_LABELS: Record<PhotoCategory, string> = {
  "stage-focal": "Stage & focal décor",
  tablescapes: "Tablescapes",
  florals: "Florals",
  "lighting-ceiling": "Lighting & ceiling",
  "entrance-details": "Entrance & details",
};
