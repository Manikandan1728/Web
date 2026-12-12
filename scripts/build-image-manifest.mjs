import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const realDir = path.resolve("public/images/real");
const outManifest = path.resolve("src/data/image-manifest.json");

const slots = [
  { id: "hero-mill", width: 1280, height: 720, alt: "Textile spinning and weaving mill hall equipped with overhead direct fogging lines" },
  { id: "pump-01", width: 1000, height: 849, alt: "High-pressure pump unit" },
  { id: "ro-plant-01", width: 1000, height: 918, alt: "Classic RO plant installation" },
  { id: "ro-plant-02", width: 1000, height: 792, alt: "Classic RO plant installation" },
  { id: "ro-plant-03", width: 1000, height: 724, alt: "Classic RO plant installation" },
];

fs.mkdirSync(realDir, { recursive: true });

const manifest = {};
let realCount = 0;

for (const slot of slots) {
  const filename = `${slot.id}.webp`;
  const realFile = path.join(realDir, filename);

  if (fs.existsSync(realFile)) {
    manifest[slot.id] = {
      src: `/images/real/${filename}`,
      sourceLayer: "real",
      width: slot.width,
      height: slot.height,
      alt: slot.alt,
    };
    realCount++;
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
  `Image manifest built: ${realCount} real, ${slots.length - realCount} optional (${realNozzles.length} auto nozzle photos).`
);
