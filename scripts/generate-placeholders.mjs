// Generates neutral, noir-toned SVG placeholders — two distinct variants per
// product (min 2 for hover-swap, spec §1/§8). The -a and -b variants differ in
// composition and tone so the crossfade on hover is perceptible. These are
// placeholders only (plan §4.3): drop licensed photography into /public/images
// under the same imageId filenames to replace them, no code change needed.
//
// Run from aveline/:  node scripts/generate-placeholders.mjs

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "images");
mkdirSync(OUT, { recursive: true });

// Colorway → tonal swatch used inside the frame (kept muted, on-brand).
const COLORWAY = {
  Noir: "#201E24",
  Oxblood: "#6B1E2B",
  Charcoal: "#2B2B2F",
  Bone: "#C9C2B6",
};

// Products mirrored minimally from lib/products.ts (id → name/colorway/imageIds).
const products = [
  { name: "Wool-Cashmere Overcoat", colorway: "Noir", imageIds: ["pr1-a", "pr1-b"] },
  { name: "Silk Slip Dress", colorway: "Oxblood", imageIds: ["pr2-a", "pr2-b"] },
  { name: "Tailored Wool Blazer", colorway: "Charcoal", imageIds: ["pr3-a", "pr3-b"] },
  { name: "Ribbed Cashmere Knit", colorway: "Bone", imageIds: ["pr4-a", "pr4-b"] },
  { name: "Full-Grain Leather Belt", colorway: "Oxblood", imageIds: ["pr5-a", "pr5-b"] },
  { name: "Wide-Leg Wool Trouser", colorway: "Noir", imageIds: ["pr6-a", "pr6-b"] },
  { name: "Quilted Leather Jacket", colorway: "Noir", imageIds: ["pr7-a", "pr7-b"] },
  { name: "Silk Georgette Blouse", colorway: "Bone", imageIds: ["pr8-a", "pr8-b"] },
  { name: "Fine Merino Turtleneck", colorway: "Charcoal", imageIds: ["pr9-a", "pr9-b"] },
  { name: "Structured Leather Tote", colorway: "Oxblood", imageIds: ["pr10-a", "pr10-b"] },
  { name: "Pleated Wool Midi Skirt", colorway: "Noir", imageIds: ["pr11-a", "pr11-b"] },
  { name: "Cotton Gabardine Trench", colorway: "Bone", imageIds: ["pr12-a", "pr12-b"] },
  { name: "Hand-Rolled Silk Scarf", colorway: "Oxblood", imageIds: ["pr13-a", "pr13-b"] },
  { name: "Cashmere Wrap Coat", colorway: "Charcoal", imageIds: ["pr14-a", "pr14-b"] },
  // Phase 8 (§6.5) — Men's pieces.
  { name: "Wool Field Overshirt", colorway: "Charcoal", imageIds: ["pr15-a", "pr15-b"] },
  { name: "Cotton Poplin Shirt", colorway: "Bone", imageIds: ["pr16-a", "pr16-b"] },
  { name: "Merino Crewneck Sweater", colorway: "Noir", imageIds: ["pr17-a", "pr17-b"] },
];

const W = 900;
const H = 1200; // 3:4 fashion portrait

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function svg({ name, colorway, variant }) {
  const swatch = COLORWAY[colorway] ?? "#2B2B2F";
  const bg = "#141317"; // between noir and noir.surface
  const isB = variant === "b";
  // Variant B: tighter crop (larger swatch), tonal shift, mirrored offset — so
  // the hover-swap reads as a genuine second angle, not the same image.
  const inset = isB ? 90 : 150;
  const rectX = inset;
  const rectY = inset + (isB ? 60 : 0);
  const rectW = W - inset * 2;
  const rectH = H - inset * 2 - (isB ? 60 : 0);
  const opacity = isB ? 0.85 : 1;
  const label = colorway.toUpperCase();

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(name)} — ${esc(colorway)}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${swatch}" stop-opacity="${opacity}"/>
      <stop offset="1" stop-color="${swatch}" stop-opacity="${(opacity * 0.55).toFixed(2)}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${bg}"/>
  <rect x="${rectX}" y="${rectY}" width="${rectW}" height="${rectH}" fill="url(#g)"/>
  <rect x="${rectX}" y="${rectY}" width="${rectW}" height="${rectH}" fill="none" stroke="#A9A29A" stroke-opacity="0.25" stroke-width="1"/>
  <text x="${W / 2}" y="${H - 96}" text-anchor="middle" fill="#EDE7DD" font-family="Georgia, 'Times New Roman', serif" font-size="42" font-style="italic">${esc(name)}</text>
  <text x="${W / 2}" y="${H - 54}" text-anchor="middle" fill="#D65068" font-family="Inter, Arial, sans-serif" font-size="20" letter-spacing="6">${esc(label)}</text>
</svg>`;
}

let count = 0;
for (const p of products) {
  for (const id of p.imageIds) {
    const variant = id.endsWith("-b") ? "b" : "a";
    writeFileSync(join(OUT, `${id}.svg`), svg({ ...p, variant }), "utf8");
    count++;
  }
}
console.log(`Generated ${count} placeholder SVGs in public/images`);
