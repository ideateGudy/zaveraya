import type { StudioOptions } from "@/types";

export const studioOptions: StudioOptions = {
  occasions: [
    {
      id: "weddings",
      label: "Weddings",
      description: "Ceremony pavilions and ballroom receptions",
    },
    {
      id: "corporate-launches",
      label: "Corporate & Launches",
      description: "Executive galas and product reveal stages",
    },
    {
      id: "birthdays-private-dinners",
      label: "Birthdays & Dinners",
      description: "Intimate long tables and milestone lounges",
    },
    {
      id: "naming-graduations",
      label: "Naming & Graduations",
      description: "Welcoming family gatherings and portrait arches",
    },
    {
      id: "funerals-memorials",
      label: "Funerals & Memorials",
      description: "Quiet, dignified tributes held with care",
    },
  ],
  palettes: [
    {
      id: "emerald-ivory",
      label: "Emerald & Ivory",
      description: "Deep emerald velvet, warm ivory, brushed brass",
      swatches: ["#0F3D2E", "#FAF6EE", "#B08D4F"],
    },
    {
      id: "gold-brass",
      label: "Gold & Brass",
      description: "Warm ivory, champagne linen, burnished gold",
      swatches: ["#C9A762", "#F3EDE0", "#6B5120"],
    },
    {
      id: "white-sage",
      label: "White & Sage",
      description: "Crisp white blooms, muted sage, natural linen",
      swatches: ["#F3EDE0", "#8FA895", "#4A5A52"],
    },
    {
      id: "blush-rose",
      label: "Blush & Rose",
      description: "Soft blush, muted rose, warm cream",
      swatches: ["#D9B8B4", "#FAF6EE", "#9E736E"],
    },
    {
      id: "midnight-brass",
      label: "Midnight & Brass",
      description: "Obsidian charcoal, warm brass, amber light",
      swatches: ["#0D1F18", "#C9A762", "#1F3A2E"],
    },
  ],
  floralStyles: [
    {
      id: "cascading",
      label: "Cascading",
      description: "Lush overhead clouds and trailing table runners",
    },
    {
      id: "sculptural-minimal",
      label: "Sculptural minimal",
      description: "Clean architectural stems in ceramic vessels",
    },
    {
      id: "garden-wild",
      label: "Garden wild",
      description: "Organic meadow clusters and airy foliage",
    },
    {
      id: "monochrome-white",
      label: "Monochrome white",
      description: "Pure white blooms with restrained greenery",
    },
  ],
  lightingMoods: [
    {
      id: "warm-candlelight",
      label: "Warm candlelight",
      description: "Taper candles, brass hurricanes, low ambient dusk",
    },
    {
      id: "golden-hour",
      label: "Golden hour",
      description: "Warm amber wash and soft honeyed highlights",
    },
    {
      id: "crisp-evening",
      label: "Crisp evening",
      description: "Focused pin-spots and clean architectural key light",
    },
    {
      id: "soft-daylight",
      label: "Soft daylight",
      description: "Diffused natural light through sheer drapery",
    },
  ],
  layouts: [
    {
      id: "long-banquet",
      label: "Long banquet",
      description: "Continuous imperial tables facing the focal stage",
    },
    {
      id: "round-tables",
      label: "Round tables",
      description: "Balanced 10-seat rounds with open dance floor",
    },
    {
      id: "lounge-stage",
      label: "Lounge & stage",
      description: "Modular low seating paired with a central focal stage",
    },
    {
      id: "intimate-cluster",
      label: "Intimate cluster",
      description: "Single conversation table or small family grouping",
    },
  ],
};

export interface VenueWalkthrough {
  id: string;
  title: string;
  venueType: string;
  description: string;
  panoramaSrc: string;
  previewSrc: string;
}

export const venueWalkthroughs: VenueWalkthrough[] = [
  {
    id: "grand-ballroom",
    title: "Grand ballroom",
    venueType: "Up to 800 guests",
    description:
      "Full emerald and ivory ballroom build with suspended floral canopy and brass candelabras.",
    panoramaSrc: "/images/_placeholders/stage-focal.svg", // TODO(client): replace at T19
    previewSrc: "/images/_placeholders/stage-focal.svg", // TODO(client): replace at T19
  },
  {
    id: "garden-pavilion",
    title: "Garden pavilion",
    venueType: "100–300 guests",
    description:
      "Open-air ceremony and reception pavilion with sheer linen draping and white garden florals.",
    panoramaSrc: "/images/_placeholders/florals.svg", // TODO(client): replace at T19
    previewSrc: "/images/_placeholders/florals.svg", // TODO(client): replace at T19
  },
  {
    id: "intimate-dining-room",
    title: "Intimate dining room",
    venueType: "20–60 guests",
    description:
      "Private candlelit salon with a single long banquet table and tailored brass tableware.",
    panoramaSrc: "/images/_placeholders/tablescapes.svg", // TODO(client): replace at T19
    previewSrc: "/images/_placeholders/tablescapes.svg", // TODO(client): replace at T19
  },
];
