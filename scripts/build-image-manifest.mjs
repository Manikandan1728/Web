import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const realDir = path.resolve("public/images/real");
const stockDir = path.resolve("public/images/stock");
const outManifest = path.resolve("src/data/image-manifest.json");

const slots = [
  { id: "hero-mill", width: 1280, height: 720, alt: "Textile spinning and weaving mill hall equipped with overhead direct fogging lines" },
  { id: "nozzle-01", width: 800, height: 800, alt: "Fog nozzle" },
  { id: "nozzle-02", width: 800, height: 800, alt: "Fog nozzle" },
  { id: "nozzle-03", width: 800, height: 800, alt: "Fog nozzle" },
  { id: "nozzle-04", width: 1000, height: 1000, alt: "Fog nozzle" },
  { id: "nozzle-05", width: 1000, height: 1000, alt: "Fog nozzle" },
  { id: "nozzle-06", width: 1000, height: 1000, alt: "Fog nozzle" },
  { id: "pump-01", width: 1000, height: 849, alt: "High-pressure pump unit" },
  { id: "pump-02", width: 1000, height: 1000, alt: "High-pressure pump unit" },
  { id: "controller-01", width: 1000, height: 1000, alt: "Automatic humidity controller panel" },
  { id: "install-01", width: 1600, height: 1000, alt: "Overhead fogging lines inside a textile weaving department" },
  { id: "install-02", width: 1600, height: 1000, alt: "Modified air-washer supply chamber fitted with ultra-fogging manifolds" },
  { id: "install-03", width: 1600, height: 1000, alt: "Spinning department floor with ambient mist humidification" },
  { id: "install-04", width: 1600, height: 1000, alt: "Modern textile production floor with overhead utility piping" },
  { id: "install-05", width: 1600, height: 1000, alt: "Textile winding and yarn handling machinery line" },
  { id: "install-06", width: 1600, height: 1000, alt: "Textile warehouse and bale storage bay with overhead fogging lines" },
  { id: "install-07", width: 1600, height: 1000, alt: "Clamped stainless steel and copper high-pressure mist header lines" },
  { id: "install-08", width: 1600, height: 1000, alt: "High-pressure pump skid paired with water filtration vessels" },
  { id: "ro-domestic", width: 1000, height: 1000, alt: "Classic RO domestic water purifier" },
  { id: "ro-250lph", width: 1000, height: 1000, alt: "Classic RO commercial water purification plant" },
  { id: "ro-500lph", width: 1000, height: 1000, alt: "Classic RO commercial water purification plant" },
  { id: "ro-1000lph", width: 1000, height: 1000, alt: "Classic RO industrial water purification plant" },
  { id: "ro-2000lph", width: 1000, height: 1000, alt: "Classic RO industrial water purification plant" },
  { id: "ro-plant-01", width: 1000, height: 918, alt: "Classic RO plant installation" },
  { id: "ro-plant-02", width: 1000, height: 792, alt: "Classic RO plant installation" },
  { id: "ro-plant-03", width: 1000, height: 724, alt: "Classic RO plant installation" },
];

fs.mkdirSync(realDir, { recursive: true });
fs.mkdirSync(stockDir, { recursive: true });

const manifest = {};
let realCount = 0;
let stockCount = 0;

for (const slot of slots) {
  const filename = `${slot.id}.webp`;
  const realFile = path.join(realDir, filename);
  const stockFile = path.join(stockDir, filename);

  if (fs.existsSync(realFile)) {
    manifest[slot.id] = {
      src: `/images/real/${filename}`,
      sourceLayer: "real",
      width: slot.width,
      height: slot.height,
      alt: slot.alt,
    };
    realCount++;
  } else if (fs.existsSync(stockFile)) {
    manifest[slot.id] = {
      src: `/images/stock/${filename}`,
      sourceLayer: "stock",
      width: slot.width,
      height: slot.height,
      alt: slot.alt,
    };
    stockCount++;
  } else {
    manifest[slot.id] = {
      src: null,
      sourceLayer: "placeholder",
      width: slot.width,
      height: slot.height,
      alt: slot.alt,
    };
  }
}

// Auto-discover any real/nozzle-*.webp photos placed by the owner without editing photos
const realFiles = fs.existsSync(realDir) ? fs.readdirSync(realDir) : [];
const nozzleFiles = realFiles
  .filter((name) => /^nozzle-.*\.webp$/i.test(name))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

const realNozzles = [];
for (const filename of nozzleFiles) {
  const fullPath = path.join(realDir, filename);
  let width = 1000;
  let height = 1000;
  try {
    const meta = await sharp(fullPath).metadata();
    if (meta.width && meta.height) {
      width = meta.width;
      height = meta.height;
    }
  } catch {
    // Fallback to square metadata if image header read fails
  }
  realNozzles.push({
    id: filename.replace(/\.webp$/i, ""),
    filename,
    src: `/images/real/${filename}`,
    width,
    height,
    alt: "Fog nozzle",
    caption: "Fog nozzle",
  });
}

manifest.__realNozzles = realNozzles;

fs.writeFileSync(outManifest, JSON.stringify(manifest, null, 2) + "\n", "utf8");
console.log(
  `Image manifest built: ${realCount} real, ${stockCount} stock, ${
    slots.length - realCount - stockCount
  } placeholder (${realNozzles.length} auto nozzle photos).`
);
