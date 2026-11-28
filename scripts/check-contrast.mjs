// WCAG AA Contrast Checker for ZAVÉRAYA design tokens (DESIGN.md section 2)
// Thresholds: 4.5:1 normal text, 3.0:1 large text / UI components

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function relativeLuminance({ r, g, b }) {
  const srgb = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hexToRgb(hex1));
  const l2 = relativeLuminance(hexToRgb(hex2));
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const light = {
  surface: "#FAF6EE",
  surfaceElevated: "#FFFCF6",
  surfaceMuted: "#F0EADD",
  ink: "#14211C",
  inkMuted: "#4A5A52",
  emerald: "#0F3D2E",
  emeraldOn: "#FFFFFF",
  emeraldInk: "#0F3D2E",
  brass: "#A68242",
  brassInk: "#6B5120",
};

const dark = {
  surface: "#0A1612",
  surfaceElevated: "#10201A",
  surfaceMuted: "#162A22",
  ink: "#F3EDE0",
  inkMuted: "#B9C2BA",
  emerald: "#247A5B",
  emeraldOn: "#FFFFFF",
  emeraldInk: "#8FD1B5",
  brass: "#C9A762",
  brassInk: "#E3C98F",
};

const band = {
  band: "#06120D",
  bandElevated: "#0D1F18",
  bandInk: "#F3EDE0",
  bandInkMuted: "#B9C2BA",
  bandBrass: "#C9A762",
};

const pairs = [
  // Light mode
  { name: "Light: ink on surface", fg: light.ink, bg: light.surface, min: 4.5 },
  { name: "Light: ink on surface-elevated", fg: light.ink, bg: light.surfaceElevated, min: 4.5 },
  { name: "Light: ink on surface-muted", fg: light.ink, bg: light.surfaceMuted, min: 4.5 },
  { name: "Light: ink-muted on surface", fg: light.inkMuted, bg: light.surface, min: 4.5 },
  { name: "Light: ink-muted on surface-elevated", fg: light.inkMuted, bg: light.surfaceElevated, min: 4.5 },
  { name: "Light: ink-muted on surface-muted", fg: light.inkMuted, bg: light.surfaceMuted, min: 4.5 },
  { name: "Light: emerald-on on emerald", fg: light.emeraldOn, bg: light.emerald, min: 4.5 },
  { name: "Light: emerald-ink on surface", fg: light.emeraldInk, bg: light.surface, min: 4.5 },
  { name: "Light: emerald-ink on surface-muted", fg: light.emeraldInk, bg: light.surfaceMuted, min: 4.5 },
  { name: "Light: brass-ink on surface", fg: light.brassInk, bg: light.surface, min: 4.5 },
  { name: "Light: brass-ink on surface-muted", fg: light.brassInk, bg: light.surfaceMuted, min: 4.5 },
  { name: "Light: brass (large/UI) on surface", fg: light.brass, bg: light.surface, min: 3.0 },

  // Dark mode
  { name: "Dark: ink on surface", fg: dark.ink, bg: dark.surface, min: 4.5 },
  { name: "Dark: ink on surface-elevated", fg: dark.ink, bg: dark.surfaceElevated, min: 4.5 },
  { name: "Dark: ink on surface-muted", fg: dark.ink, bg: dark.surfaceMuted, min: 4.5 },
  { name: "Dark: ink-muted on surface", fg: dark.inkMuted, bg: dark.surface, min: 4.5 },
  { name: "Dark: ink-muted on surface-elevated", fg: dark.inkMuted, bg: dark.surfaceElevated, min: 4.5 },
  { name: "Dark: ink-muted on surface-muted", fg: dark.inkMuted, bg: dark.surfaceMuted, min: 4.5 },
  { name: "Dark: emerald-on on emerald", fg: dark.emeraldOn, bg: dark.emerald, min: 4.5 },
  { name: "Dark: emerald-ink on surface", fg: dark.emeraldInk, bg: dark.surface, min: 4.5 },
  { name: "Dark: emerald-ink on surface-muted", fg: dark.emeraldInk, bg: dark.surfaceMuted, min: 4.5 },
  { name: "Dark: brass-ink on surface", fg: dark.brassInk, bg: dark.surface, min: 4.5 },
  { name: "Dark: brass-ink on surface-muted", fg: dark.brassInk, bg: dark.surfaceMuted, min: 4.5 },
  { name: "Dark: brass (large/UI) on surface", fg: dark.brass, bg: dark.surface, min: 3.0 },

  // Dark architectural bands
  { name: "Band: band-ink on band", fg: band.bandInk, bg: band.band, min: 4.5 },
  { name: "Band: band-ink on band-elevated", fg: band.bandInk, bg: band.bandElevated, min: 4.5 },
  { name: "Band: band-ink-muted on band", fg: band.bandInkMuted, bg: band.band, min: 4.5 },
  { name: "Band: band-ink-muted on band-elevated", fg: band.bandInkMuted, bg: band.bandElevated, min: 4.5 },
  { name: "Band: band-brass on band", fg: band.bandBrass, bg: band.band, min: 4.5 },
];

let failed = 0;
for (const p of pairs) {
  const ratio = contrastRatio(p.fg, p.bg);
  const pass = ratio >= p.min;
  if (!pass) failed++;
  console.log(`${pass ? "PASS" : "FAIL"} ${ratio.toFixed(2)}:1 (min ${p.min}:1) — ${p.name} (${p.fg} on ${p.bg})`);
}

if (failed > 0) {
  console.error(`\n${failed} pair(s) failed WCAG AA.`);
  process.exit(1);
}
console.log("\nAll contrast pairs passed WCAG AA.");
