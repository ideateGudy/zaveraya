import type { PastEvent } from "@/types";

// TODO(client): replace placeholder past-event specifics (titles/dates) with verified studio commissions before launch.
export const pastEvents: PastEvent[] = [
  {
    id: "past-1",
    title: "Victoria Island Ballroom Wedding", // TODO(client)
    eventType: "weddings",
    venueType: "Hotel Ballroom · Lagos",
    guestScale: "450 guests",
    season: "Dry Season",
    image: {
      src: "/images/past-events/01-ballroom-wedding.webp",
      alt: "Emerald and ivory ballroom wedding reception stage and dining tables",
      width: 1200,
      height: 896,
    },
    caption: "Weddings · Hotel Ballroom · 450 guests · Dry Season",
    isPlaceholder: true,
  },
  {
    id: "past-2",
    title: "Maitama Executive Gala", // TODO(client)
    eventType: "corporate-launches",
    venueType: "Conference Hall · Abuja",
    guestScale: "320 guests",
    season: "Q4 Gala",
    image: {
      src: "/images/past-events/02-corporate-gala.webp",
      alt: "Midnight and brass corporate gala room with pin-spot table lighting",
      width: 1200,
      height: 896,
    },
    caption: "Corporate · Conference Hall · 320 guests · Q4 Gala",
    isPlaceholder: true,
  },
  {
    id: "past-3",
    title: "Ikoyi Candlelit Birthday Dinner", // TODO(client)
    eventType: "birthdays-private-dinners",
    venueType: "Private Residence · Ikoyi",
    guestScale: "40 guests",
    season: "Evening",
    image: {
      src: "/images/past-events/03-private-dinner.webp",
      alt: "Long candlelit private dinner table with brass candlesticks and ivory florals",
      width: 1200,
      height: 896,
    },
    caption: "Private Dinner · Private Residence · 40 guests · Evening",
    isPlaceholder: true,
  },
  {
    id: "past-4",
    title: "Lekki Naming Reception", // TODO(client)
    eventType: "naming-graduations",
    venueType: "Garden Marquee · Lekki",
    guestScale: "120 guests",
    season: "Morning",
    image: {
      src: "/images/past-events/04-naming-ceremony.webp",
      alt: "Soft white and sage floral arch for a family naming reception",
      width: 1200,
      height: 896,
    },
    caption: "Naming Ceremony · Garden Marquee · 120 guests · Morning",
    isPlaceholder: true,
  },
  {
    id: "past-5",
    title: "Wuse II Graduation Dinner", // TODO(client)
    eventType: "naming-graduations",
    venueType: "Private Salon · Abuja",
    guestScale: "90 guests",
    season: "Summer",
    image: {
      src: "/images/past-events/05-graduation-reception.webp",
      alt: "Emerald and ivory graduation reception entrance and dining tables",
      width: 1200,
      height: 896,
    },
    caption: "Graduation · Private Salon · 90 guests · Summer",
    isPlaceholder: true,
  },
  {
    id: "past-6",
    title: "Service of Songs & Tribute", // TODO(client)
    eventType: "funerals-memorials",
    venueType: "Memorial Hall · Lagos",
    guestScale: "180 guests",
    season: "Evening",
    image: {
      src: "/images/past-events/06-memorial-service.webp",
      alt: "Calm white floral tribute and soft candlelight in a memorial hall",
      width: 1200,
      height: 896,
    },
    caption: "Memorial · Memorial Hall · 180 guests · Evening",
    isPlaceholder: true,
  },
];
