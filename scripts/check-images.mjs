import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const SRC_DIR = path.join(ROOT, "src");

const MAX_360_BYTES = 1.5 * 1024 * 1024;
const MAX_GALLERY_BYTES = 500 * 1024; // 400 KB target with slight WebP margin — warn above 400 KB, fail above 500 KB

const errors = [];
const warnings = [];
const referenced = new Set();

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const srcFiles = walk(SRC_DIR);

// 1. Check for any leftover _placeholders references
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (content.includes("_placeholders")) {
    errors.push(`Leftover _placeholders reference in ${path.relative(ROOT, file)}`);
  }
  if (content.includes("replace at T19")) {
    errors.push(`Leftover 'replace at T19' marker in ${path.relative(ROOT, file)}`);
  }

  // Collect literal /images/... paths
  const matches = content.match(/\/images\/[a-zA-Z0-9_./-]+\.(webp|jpg|jpeg|png|svg)/g) || [];
  for (const m of matches) referenced.add(m);
}

// 2. Add dynamic template patterns (15 events x 7 images + 5x5 studio previews)
const eventsSrc = fs.readFileSync(path.join(SRC_DIR, "data", "events.ts"), "utf8");
const slugs = [...eventsSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const eventFiles = [
  "stage-focal-1.webp",
  "stage-focal-2.webp",
  "tablescapes-1.webp",
  "tablescapes-2.webp",
  "florals-1.webp",
  "lighting-ceiling-1.webp",
  "entrance-details-1.webp",
];
for (const slug of slugs) {
  for (const f of eventFiles) {
    referenced.add(`/images/events/${slug}/${f}`);
  }
}

const occasions = [
  "weddings",
  "corporate-launches",
  "birthdays-private-dinners",
  "naming-graduations",
  "funerals-memorials",
];
const palettes = [
  "emerald-ivory",
  "gold-brass",
  "white-sage",
  "blush-rose",
  "midnight-brass",
];
for (const occ of occasions) {
  for (const pal of palettes) {
    referenced.add(`/images/studio/${occ}-${pal}.webp`);
  }
}

// 3. Verify _placeholders folder is deleted
if (fs.existsSync(path.join(PUBLIC_DIR, "images", "_placeholders"))) {
  errors.push("public/images/_placeholders directory still exists");
}

// 4. Verify every referenced file exists and meets size budgets
for (const rel of [...referenced].sort()) {
  const full = path.join(PUBLIC_DIR, rel.replace(/^\//, ""));
  if (!fs.existsSync(full)) {
    errors.push(`Missing image: ${rel}`);
    continue;
  }
  const size = fs.statSync(full).size;
  const is360 = rel.includes("/studio/360/");
  const limit = is360 ? MAX_360_BYTES : MAX_GALLERY_BYTES;
  if (size > limit) {
    errors.push(
      `Oversize image (${(size / 1024).toFixed(1)} KB > ${(limit / 1024).toFixed(0)} KB): ${rel}`
    );
  } else if (!is360 && size > 400 * 1024) {
    warnings.push(`Image > 400 KB (${(size / 1024).toFixed(1)} KB): ${rel}`);
  }
}

console.log(`Checked ${referenced.size} referenced image paths.`);
if (warnings.length) {
  console.warn("Warnings:\n" + warnings.join("\n"));
}
if (errors.length) {
  console.error("Errors:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("ALL IMAGE CHECKS PASSED!");
