import type { EventItem, ImageRef, PhotoCategory } from "@/types";

function eventImages(slug: string, title: string): Record<PhotoCategory, ImageRef[]> {
  const make = (cat: PhotoCategory, label: string, index: number): ImageRef => ({
    src: `/images/events/${slug}/${cat}-${index}.webp`,
    alt: `${title} — ${label} view ${index}`,
    width: 1200,
    height: 896,
  });

  return {
    "stage-focal": [
      make("stage-focal", "stage and focal décor", 1),
      make("stage-focal", "stage and focal décor", 2),
    ],
    tablescapes: [
      make("tablescapes", "tablescape", 1),
      make("tablescapes", "tablescape", 2),
    ],
    florals: [make("florals", "floral arrangement", 1)],
    "lighting-ceiling": [make("lighting-ceiling", "lighting and ceiling", 1)],
    "entrance-details": [make("entrance-details", "entrance and details", 1)],
  };
}

export const events: EventItem[] = [
  {
    slug: "royal-emerald-banquet",
    title: "Royal Emerald Banquet",
    eventType: "weddings",
    summary:
      "Deep emerald velvet drapery, warm ivory florals, and brushed brass candelabras staged for a grand ballroom reception.",
    description: [
      "Built for large ballroom receptions in Lagos and Abuja, this production frames the room with floor-to-ceiling emerald velvet and architectural ivory arches. A suspended floral canopy anchors the dance floor while tall brass candelabras carry warm light across long banquet tables.",
      "Every element is fabricated and styled in-house—from custom stage panelling and linen selection to coordinated charger plates and entrance floral plinths—so the room reads as one cohesive composition.",
    ],
    paletteFamily: "Emerald & Ivory",
    palette: ["Deep Emerald", "Warm Ivory", "Brushed Brass"],
    florals: ["White Phalaenopsis", "Ivory Garden Roses", "Ruscus Foliage"],
    lighting: ["Warm Pin-Spots", "Candlelight", "Soft Amber Wash"],
    guestMin: 300,
    guestMax: 800,
    startingFromNgn: 3500000, // TODO(client): confirm starting price band
    priceBand: "From ₦3,500,000", // TODO(client)
    featured: true,
    images: eventImages("royal-emerald-banquet", "Royal Emerald Banquet"),
    whatsappTopic: "Royal Emerald Banquet (Wedding)",
  },
  {
    slug: "gilded-ivory-reception",
    title: "Gilded Ivory Reception",
    eventType: "weddings",
    summary:
      "Layered ivory drapery, sculpted gold metalwork, and cascading white blooms for classic evening receptions.",
    description: [
      "Designed around warm ivory tones and satin-finished brass, this reception layout balances classical proportion with clean contemporary lines. Mirrored aisle runners and fluted backdrop panels reflect the glow of tapered candles.",
      "Our production team coordinates table geometry, floral heights, and overhead rigging so sightlines remain open from every seat in the room.",
    ],
    paletteFamily: "Gold & Brass",
    palette: ["Warm Ivory", "Brushed Gold", "Champagne"],
    florals: ["White Hydrangea", "O'Hara Roses", "Trailing Jasmine"],
    lighting: ["Chandelier Dimming", "Warm Table Pin-Spots", "Uplighting"],
    guestMin: 200,
    guestMax: 500,
    startingFromNgn: 3000000, // TODO(client)
    priceBand: "From ₦3,000,000", // TODO(client)
    featured: false,
    images: eventImages("gilded-ivory-reception", "Gilded Ivory Reception"),
    whatsappTopic: "Gilded Ivory Reception (Wedding)",
  },
  {
    slug: "garden-pavilion-ceremony",
    title: "Garden Pavilion Ceremony",
    eventType: "weddings",
    summary:
      "Open-air timber and linen framing with wild white garden florals and soft sage greenery.",
    description: [
      "Tailored for waterfront lawns, estate gardens, and glass marquees, this ceremony and reception setting pairs breathable ivory linen with organic floral Meadow installations along the aisle.",
      "Weather-conscious rigging, weighted plinths, and dusk-ready warm festoon lighting allow the celebration to transition smoothly from late afternoon into evening.",
    ],
    paletteFamily: "White & Sage",
    palette: ["Crisp White", "Soft Sage", "Natural Linen"],
    florals: ["Delphinium", "White Ranunculus", "Olive & Eucalyptus"],
    lighting: ["Golden Hour Natural", "Warm Festoon", "Lantern Clusters"],
    guestMin: 100,
    guestMax: 300,
    startingFromNgn: 2500000, // TODO(client)
    priceBand: "From ₦2,500,000", // TODO(client)
    featured: true,
    images: eventImages("garden-pavilion-ceremony", "Garden Pavilion Ceremony"),
    whatsappTopic: "Garden Pavilion Ceremony (Wedding)",
  },
  {
    slug: "heritage-gold-stage",
    title: "Heritage Gold Stage",
    eventType: "weddings",
    summary:
      "Architectural gold-trimmed stage framing and rich ceremonial seating crafted for traditional engagements and grand celebrations.",
    description: [
      "Created for traditional ceremonies and large family celebrations, this staging honours ceremonial moments with elevated timber platforms, tailored upholstery, and lush sculptural floral borders.",
      "Surrounding guest tables mirror the warm gold and cream palette while leaving generous circulation for entrances, drummers, and family presentations.",
    ],
    paletteFamily: "Gold & Brass",
    palette: ["Burnished Gold", "Cream", "Warm Umber"],
    florals: ["Cream Roses", "Orchid Sprays", "Gilded Palm Accents"],
    lighting: ["Stage Key Lighting", "Warm Perimeter Wash", "Chandeliers"],
    guestMin: 400,
    guestMax: 1000,
    startingFromNgn: 4000000, // TODO(client)
    priceBand: "From ₦4,000,000", // TODO(client)
    featured: false,
    images: eventImages("heritage-gold-stage", "Heritage Gold Stage"),
    whatsappTopic: "Heritage Gold Stage (Wedding)",
  },
  {
    slug: "obsidian-gala-night",
    title: "Obsidian Gala Night",
    eventType: "corporate-launches",
    summary:
      "Deep charcoal drapery, brushed brass accents, and precision pin-spot lighting for executive galas and milestone dinners.",
    description: [
      "Conceived for corporate anniversaries, annual galas, and black-tie awards nights, Obsidian Gala Night uses dark acoustic drapery and controlled directional lighting to focus attention on the stage and dining tables.",
      "Custom podiums, branded step-and-repeat walls, and low architectural floral vessels keep the room disciplined, composed, and camera-ready.",
    ],
    paletteFamily: "Midnight & Brass",
    palette: ["Obsidian", "Brushed Brass", "Warm White"],
    florals: ["White Calla Lilies", "Anthurium", "Dark Monstera"],
    lighting: ["Precision Pin-Spots", "Stage Gobos", "Low Ambient Dusk"],
    guestMin: 300,
    guestMax: 600,
    startingFromNgn: 2800000, // TODO(client)
    priceBand: "From ₦2,800,000", // TODO(client)
    featured: true,
    images: eventImages("obsidian-gala-night", "Obsidian Gala Night"),
    whatsappTopic: "Obsidian Gala Night (Corporate)",
  },
  {
    slug: "minimal-launch-stage",
    title: "Minimal Launch Stage",
    eventType: "corporate-launches",
    summary:
      "Clean monochrome plinths, seamless backdrop architecture, and crisp daylight-balanced lighting for product reveals.",
    description: [
      "Built for brand unveilings, press briefings, and showroom launches, this setup strips away visual noise so the product and speakers hold full focus.",
      "Modular matte panels, concealed cable routing, and sculptural monochrome floral accents adapt cleanly to hotel ballrooms, galleries, and flagship retail spaces.",
    ],
    paletteFamily: "Monochrome",
    palette: ["Matte Chalk", "Charcoal", "Brushed Steel"],
    florals: ["White Anthurium", "Sculptural Branches", "Moss Beds"],
    lighting: ["Crisp Evening Key", "Linear LED Wash", "Accent Spots"],
    guestMin: 100,
    guestMax: 400,
    startingFromNgn: 1800000, // TODO(client)
    priceBand: "From ₦1,800,000", // TODO(client)
    featured: false,
    images: eventImages("minimal-launch-stage", "Minimal Launch Stage"),
    whatsappTopic: "Minimal Launch Stage (Corporate)",
  },
  {
    slug: "crystal-awards-evening",
    title: "Crystal Awards Evening",
    eventType: "corporate-launches",
    summary:
      "High-contrast monochrome staging, glass risers, and tiered banquet seating for formal industry recognition nights.",
    description: [
      "Engineered for high-visibility awards ceremonies and gala dinners, this design pairs crisp black and ivory table styling with tiered stage lighting and reflective crystal accents.",
      "Entrance tunnels, media walls, and table numbering are integrated into one visual system from arrival through the closing toast.",
    ],
    paletteFamily: "Monochrome",
    palette: ["Ivory", "Jet Black", "Clear Crystal"],
    florals: ["White Phalaenopsis", "White Roses", "Silver Dollar"],
    lighting: ["Dynamic Stage Wash", "Table Pin-Spots", "Crystal Uplight"],
    guestMin: 200,
    guestMax: 500,
    startingFromNgn: 2400000, // TODO(client)
    priceBand: "From ₦2,400,000", // TODO(client)
    featured: false,
    images: eventImages("crystal-awards-evening", "Crystal Awards Evening"),
    whatsappTopic: "Crystal Awards Evening (Corporate)",
  },
  {
    slug: "candlelit-milestone-dinner",
    title: "Candlelit Milestone Dinner",
    eventType: "birthdays-private-dinners",
    summary:
      "One long emerald-draped banquet table lit by tapered brass candlesticks and low sculptural florals for intimate hosting.",
    description: [
      "Ideal for 30th, 40th, and 50th birthday dinners or private family hosting, this layout transforms a dining room or marquee into an intimate candlelit salon.",
      "Pressed linen, hand-lettered place cards, and low floral runners keep conversation effortless across the table.",
    ],
    paletteFamily: "Emerald & Ivory",
    palette: ["Forest Emerald", "Ivory Linen", "Antique Brass"],
    florals: ["Ivory Spray Roses", "Hellebores", "Trailing Ivy"],
    lighting: ["Taper Candlelight", "Dimmed Warm Overhead", "Soft Wall Wash"],
    guestMin: 20,
    guestMax: 60,
    startingFromNgn: 800000, // TODO(client)
    priceBand: "From ₦800,000", // TODO(client)
    featured: true,
    images: eventImages("candlelit-milestone-dinner", "Candlelit Milestone Dinner"),
    whatsappTopic: "Candlelit Milestone Dinner (Private Dinner)",
  },
  {
    slug: "garden-birthday-brunch",
    title: "Garden Birthday Brunch",
    eventType: "birthdays-private-dinners",
    summary:
      "Sunlit blush and rose florals, woven textures, and relaxed lounge clusters for daytime celebrations.",
    description: [
      "Styled for daytime garden brunches and terrace gatherings, this concept pairs soft blush florals and ceramic vessels with shaded lounge seating and parasols.",
      "Fresh-cut seasonal stems and light linen runners feel natural in bright Lagos or Abuja daylight.",
    ],
    paletteFamily: "Blush & Rose",
    palette: ["Soft Blush", "Warm Ivory", "Muted Rose"],
    florals: ["Blush Peonies", "Sweet Pea", "Garden Foliage"],
    lighting: ["Soft Daylight", "Dappled Shade", "Glass Hurricanes"],
    guestMin: 30,
    guestMax: 100,
    startingFromNgn: 900000, // TODO(client)
    priceBand: "From ₦900,000", // TODO(client)
    featured: false,
    images: eventImages("garden-birthday-brunch", "Garden Birthday Brunch"),
    whatsappTopic: "Garden Birthday Brunch (Private Dinner)",
  },
  {
    slug: "rooftop-soiree",
    title: "Rooftop Soirée",
    eventType: "birthdays-private-dinners",
    summary:
      "Low-slung lounge seating, warm brass lanterns, and midnight drapery framed against the evening skyline.",
    description: [
      "Designed for rooftop terraces and penthouse decks, this cocktail and dinner layout balances wind-safe floral vessels with plush modular lounge seating.",
      "Warm ambient lanterns and a bespoke bar back create an inviting evening focal point without blocking the city view.",
    ],
    paletteFamily: "Midnight & Brass",
    palette: ["Midnight Navy", "Brushed Brass", "Warm Sand"],
    florals: ["White Orchids", "Burgundy Ranunculus", "Palm Fronds"],
    lighting: ["Brass Lanterns", "Bar Under-Glow", "Warm String Canopy"],
    guestMin: 40,
    guestMax: 120,
    startingFromNgn: 1100000, // TODO(client)
    priceBand: "From ₦1,100,000", // TODO(client)
    featured: false,
    images: eventImages("rooftop-soiree", "Rooftop Soirée"),
    whatsappTopic: "Rooftop Soirée (Private Dinner)",
  },
  {
    slug: "soft-white-naming",
    title: "Soft White Naming Ceremony",
    eventType: "naming-graduations",
    summary:
      "Gentle ivory drapery, airy white and sage florals, and welcoming family seating for naming ceremonies.",
    description: [
      "Crafted for morning and afternoon naming ceremonies, this setting pairs soft ivory fabric arches with fresh white and sage arrangements that feel calm and welcoming for elders and young families alike.",
      "Dedicated seating for parents and grandparents, a clean photo backdrop, and shaded dining tables keep the gathering comfortable.",
    ],
    paletteFamily: "White & Sage",
    palette: ["Soft White", "Sage Leaf", "Warm Cream"],
    florals: ["White Roses", "Baby's Breath Clouds", "Eucalyptus"],
    lighting: ["Soft Daylight", "Sheer Drapery Diffusers", "Warm Accents"],
    guestMin: 60,
    guestMax: 200,
    startingFromNgn: 1200000, // TODO(client)
    priceBand: "From ₦1,200,000", // TODO(client)
    featured: true,
    images: eventImages("soft-white-naming", "Soft White Naming Ceremony"),
    whatsappTopic: "Soft White Naming Ceremony (Milestone)",
  },
  {
    slug: "emerald-graduation-reception",
    title: "Emerald Graduation Reception",
    eventType: "naming-graduations",
    summary:
      "Tailored emerald and ivory dining tables, a clean photo arch, and warm brass accents for academic milestones.",
    description: [
      "Built for graduation dinners and family celebrations, this design frames a dedicated portrait arch and toast stage alongside polished emerald-and-ivory guest tables.",
      "Subtle brass candleholders and structured greenery give the room a celebratory yet composed finish.",
    ],
    paletteFamily: "Emerald & Ivory",
    palette: ["Emerald Green", "Ivory", "Brushed Brass"],
    florals: ["White Hydrangea", "Ivory Roses", "Italian Ruscus"],
    lighting: ["Warm Overhead Wash", "Arch Accent Spots", "Taper Candles"],
    guestMin: 80,
    guestMax: 250,
    startingFromNgn: 1300000, // TODO(client)
    priceBand: "From ₦1,300,000", // TODO(client)
    featured: true,
    images: eventImages("emerald-graduation-reception", "Emerald Graduation Reception"),
    whatsappTopic: "Emerald Graduation Reception (Milestone)",
  },
  {
    slug: "milestone-garden-party",
    title: "Milestone Garden Party",
    eventType: "naming-graduations",
    summary:
      "Blush floral clusters, airy linen canopies, and round family tables staged for outdoor milestone gatherings.",
    description: [
      "Suited to outdoor family receptions, dedications, and graduation lunches, this setup combines breathable canopy draping with soft blush and cream centrepieces.",
      "Thoughtful layout planning ensures clear walkways, comfortable seating, and a dedicated space for family portraits.",
    ],
    paletteFamily: "Blush & Rose",
    palette: ["Blush Pink", "Ivory", "Warm Champagne"],
    florals: ["Pink Garden Roses", "Lisianthus", "Olive Branches"],
    lighting: ["Golden Hour Daylight", "Warm Canopy Glow", "Lanterns"],
    guestMin: 50,
    guestMax: 150,
    startingFromNgn: 1000000, // TODO(client)
    priceBand: "From ₦1,000,000", // TODO(client)
    featured: false,
    images: eventImages("milestone-garden-party", "Milestone Garden Party"),
    whatsappTopic: "Milestone Garden Party (Milestone)",
  },
  {
    slug: "quiet-tribute-white",
    title: "Quiet Tribute in White",
    eventType: "funerals-memorials",
    summary:
      "Restrained white florals, soft pleated ivory drapery, and calm seating arranged for dignified memorial services.",
    description: [
      "Designed with quiet care for church services, tribute halls, and family receptions, this arrangement centres on pure white blooms, natural greenery, and unhurried spatial order.",
      "Our team coordinates discreetly with family representatives and venue staff so portrait easels, floral tributes, and guest seating are in place well before arrival.",
    ],
    paletteFamily: "White & Sage",
    palette: ["Pure White", "Muted Sage", "Soft Ivory"],
    florals: ["White Lilies", "White Roses", "Quiet Greenery"],
    lighting: ["Soft Daylight", "Gentle Warm Wash", "Pillar Candles"],
    guestMin: 50,
    guestMax: 300,
    startingFromNgn: null,
    priceBand: "Enquire for pricing",
    featured: false,
    images: eventImages("quiet-tribute-white", "Quiet Tribute in White"),
    whatsappTopic: "Quiet Tribute in White (Memorial)",
  },
  {
    slug: "evening-of-remembrance",
    title: "Evening of Remembrance",
    eventType: "funerals-memorials",
    summary:
      "Deep emerald drapery, warm candlelight, and composed ivory floral tributes for candlelit services of songs and receptions.",
    description: [
      "Created for evening services of songs and dignified remembrance dinners, this setting uses deep emerald fabric, warm pillar candles, and low white floral arrangements to hold a calm, respectful atmosphere.",
      "Every detail—from tribute display tables to quiet background lighting—is handled discreetly by our production crew.",
    ],
    paletteFamily: "Emerald & Ivory",
    palette: ["Deep Emerald", "Soft Ivory", "Muted Brass"],
    florals: ["White Orchids", "Ivory Roses", "Eucalyptus"],
    lighting: ["Warm Pillar Candles", "Soft Dimmed Wash", "Portrait Spot"],
    guestMin: 40,
    guestMax: 200,
    startingFromNgn: null,
    priceBand: "Enquire for pricing",
    featured: false,
    images: eventImages("evening-of-remembrance", "Evening of Remembrance"),
    whatsappTopic: "Evening of Remembrance (Memorial)",
  },
];
