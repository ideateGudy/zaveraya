import type { Review } from "@/types";

// TODO(client): replace all placeholder reviews with verified client reviews before launch.
// Do not emit AggregateRating or Review JSON-LD while isPlaceholder is true.
export const reviews: Review[] = [
  {
    id: "rev-1",
    name: "Tolu & Chidi A.", // TODO(client)
    eventType: "weddings",
    occasionLabel: "Ballroom Wedding · Lagos",
    quote:
      "The room felt calm and cohesive from the moment we walked in. Every floral arch and candle placement matched the drawings we approved weeks earlier.",
    rating: 5,
    dateLabel: "Placeholder review · TODO(client)",
    isPlaceholder: true,
  },
  {
    id: "rev-2",
    name: "Ngozi M.", // TODO(client)
    eventType: "corporate-launches",
    occasionLabel: "Executive Gala · Abuja",
    quote:
      "Our leadership dinner required disciplined branding without looking like a trade booth. ZAVÉRAYA delivered crisp stage lighting and effortless table styling on schedule.",
    rating: 5,
    dateLabel: "Placeholder review · TODO(client)",
    isPlaceholder: true,
  },
  {
    id: "rev-3",
    name: "Damilola K.", // TODO(client)
    eventType: "birthdays-private-dinners",
    occasionLabel: "40th Birthday Dinner · Ikoyi",
    quote:
      "We wanted an intimate candlelit dinner for forty guests where everyone could talk easily across the table. The linen, brass, and low florals were just right.",
    rating: 5,
    dateLabel: "Placeholder review · TODO(client)",
    isPlaceholder: true,
  },
  {
    id: "rev-4",
    name: "Kelechi & Funke O.", // TODO(client)
    eventType: "naming-graduations",
    occasionLabel: "Naming Ceremony · Victoria Island",
    quote:
      "Planning from London could have been stressful, but their WhatsApp updates and clear layout notes made every decision straightforward.",
    rating: 5,
    dateLabel: "Placeholder review · TODO(client)",
    isPlaceholder: true,
  },
  {
    id: "rev-5",
    name: "The Adeyemi Family", // TODO(client)
    eventType: "funerals-memorials",
    occasionLabel: "Memorial Service · Lagos",
    quote:
      "Their team worked quietly and respectfully from start to finish. The white florals and portrait framing gave our family a peaceful space to receive guests.",
    rating: 5,
    dateLabel: "Placeholder review · TODO(client)",
    isPlaceholder: true,
  },
  {
    id: "rev-6",
    name: "Ibrahim S.", // TODO(client)
    eventType: "corporate-launches",
    occasionLabel: "Product Launch · Abuja",
    quote:
      "Load-in and strike were seamless. The minimal stage architecture let our product reveal take centre stage without visual clutter.",
    rating: 5,
    dateLabel: "Placeholder review · TODO(client)",
    isPlaceholder: true,
  },
];
