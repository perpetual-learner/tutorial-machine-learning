// Converts Archivo SemiBold (woff2 from @fontsource) into a subsetted
// three.js typeface.json for the hero's extruded letterforms.
// Run once: node scripts/build-typeface.mjs  → public/fonts/archivo-600.typeface.json
import { readFile, writeFile, mkdir } from "node:fs/promises";
import wawoff2 from "wawoff2";
import opentype from "opentype.js";

const SRC = "node_modules/@fontsource/archivo/files/archivo-latin-600-normal.woff2";
const OUT = "public/fonts/archivo-600.typeface.json";
// Hero headline + calculator/status glyphs only — keeps the JSON small.
const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,–—-&%/():+↓";

const woff2 = await readFile(SRC);
const ttf = await wawoff2.decompress(woff2);
const font = opentype.parse(new Uint8Array(ttf).buffer);

const scale = (100 * 1000) / (font.unitsPerEm * 72); // facetype.js convention
const round = (v) => Math.round(v * scale * 100) / 100;

const glyphs = {};
for (const ch of CHARS) {
  const glyph = font.charToGlyph(ch);
  if (!glyph || glyph.index === 0) continue;
  const raw = glyph.path; // raw font-unit coords, y-up — matches typeface.json
  let o = "";
  for (const cmd of raw.commands) {
    if (cmd.type === "M") o += `m ${round(cmd.x)} ${round(cmd.y)} `;
    else if (cmd.type === "L") o += `l ${round(cmd.x)} ${round(cmd.y)} `;
    else if (cmd.type === "Q") o += `q ${round(cmd.x)} ${round(cmd.y)} ${round(cmd.x1)} ${round(cmd.y1)} `;
    else if (cmd.type === "C")
      o += `b ${round(cmd.x)} ${round(cmd.y)} ${round(cmd.x1)} ${round(cmd.y1)} ${round(cmd.x2)} ${round(cmd.y2)} `;
    // Z: three.js ShapePath closes subpaths on the next moveTo
  }
  glyphs[ch] = {
    ha: Math.round(glyph.advanceWidth * scale),
    x_min: Math.round((glyph.xMin ?? 0) * scale),
    x_max: Math.round((glyph.xMax ?? 0) * scale),
    o: o.trim(),
  };
}

const data = {
  glyphs,
  familyName: "Archivo SemiBold",
  ascender: Math.round(font.ascender * scale),
  descender: Math.round(font.descender * scale),
  underlinePosition: -100,
  underlineThickness: 50,
  boundingBox: {
    xMin: Math.round(font.tables.head.xMin * scale),
    yMin: Math.round(font.tables.head.yMin * scale),
    xMax: Math.round(font.tables.head.xMax * scale),
    yMax: Math.round(font.tables.head.yMax * scale),
  },
  resolution: 1000,
  original_font_information: { format: 0, fontFamily: "Archivo" },
};

await mkdir("public/fonts", { recursive: true });
await writeFile(OUT, JSON.stringify(data));
console.log(`wrote ${OUT}: ${Object.keys(glyphs).length} glyphs, ${(JSON.stringify(data).length / 1024).toFixed(1)} KiB`);
