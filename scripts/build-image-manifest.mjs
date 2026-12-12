import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const realDir = path.resolve("public/images/real");
const videosDir = path.resolve("public/videos");
const outManifest = path.resolve("src/data/image-manifest.json");

const slots = [
  { id: "hero-mill", width: 1280, height: 720, alt: "Textile spinning and weaving mill hall equipped with overhead direct fogging lines" },
  { id: "pump-01", width: 1000, height: 849, alt: "High-pressure pump unit" },
  {
    id: "ro-plant-01",
    width: 1000,
    height: 918,
    alt: "RO plant with blue pressure vessel, stainless steel RO skid and dosing tank",
  },
  {
    id: "ro-plant-02",
    width: 1000,
    height: 792,
    alt: "RO plant with beige pressure vessel, two blue filter housings, vertical pump and control panel",
  },
  {
    id: "ro-plant-03",
    width: 1000,
    height: 724,
    alt: "RO plant with blue pressure vessel, stainless steel skid with flow meters and dosing pump",
  },
];

fs.mkdirSync(realDir, { recursive: true });
fs.mkdirSync(videosDir, { recursive: true });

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

const realFiles = fs.existsSync(realDir) ? fs.readdirSync(realDir) : [];

const knownRoAlts = {
  "ro-plant-01.webp": "RO plant with blue pressure vessel, stainless steel RO skid and dosing tank",
  "ro-plant-02.webp": "RO plant with beige pressure vessel, two blue filter housings, vertical pump and control panel",
  "ro-plant-03.webp": "RO plant with blue pressure vessel, stainless steel skid with flow meters and dosing pump",
};

async function collectByPrefix(prefixRegex, defaultAlt, altMap = {}) {
  const matches = realFiles
    .filter((name) => prefixRegex.test(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));

  const items = [];
  for (const filename of matches) {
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
      // Fallback to default square metadata
    }
    items.push({
      id: filename.replace(/\.webp$/i, ""),
      filename,
      src: `/images/real/${filename}`,
      width,
      height,
      alt: altMap[filename] || defaultAlt,
      caption: defaultAlt,
    });
  }
  return items;
}

const realNozzles = await collectByPrefix(/^nozzle-.*\.webp$/i, "Fog nozzle");
const realRoPlants = await collectByPrefix(/^ro-plant-.*\.webp$/i, "Classic RO plant installation", knownRoAlts);

// Auto-discover any .mp4 videos placed inside public/videos/
const knownVideoTitles = {
  "fogging-ceiling-mill": "Fog from ceiling nozzle lines in a textile mill",
  "nozzle-line-installation-portrait": "Nozzle line installation",
  "spinning-hall-walkthrough-portrait": "Spinning hall walkthrough",
};

const videoFiles = fs.existsSync(videosDir)
  ? fs
      .readdirSync(videosDir)
      .filter((name) => /\.mp4$/i.test(name))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
  : [];

const realVideos = [];
for (const filename of videoFiles) {
  const base = filename.replace(/\.mp4$/i, "");
  const cleanBase = base.replace(/-portrait$/i, "");
  const posterCandidate1 = `${base}-poster.webp`;
  const posterCandidate2 = `${cleanBase}-poster.webp`;
  const posterName = fs.existsSync(path.join(videosDir, posterCandidate1))
    ? posterCandidate1
    : fs.existsSync(path.join(videosDir, posterCandidate2))
      ? posterCandidate2
      : "";

  let orientation = base.toLowerCase().includes("portrait") ? "portrait" : "landscape";
  let width = orientation === "portrait" ? 360 : 848;
  let height = orientation === "portrait" ? 640 : 478;

  if (posterName) {
    try {
      const meta = await sharp(path.join(videosDir, posterName)).metadata();
      if (meta.width && meta.height) {
        width = meta.width;
        height = meta.height;
        orientation = meta.height > meta.width ? "portrait" : "landscape";
      }
    } catch {
      // Retain default orientation & dimensions
    }
  }

  realVideos.push({
    id: base,
    filename,
    src: `/videos/${filename}`,
    poster: posterName ? `/videos/${posterName}` : "",
    title: knownVideoTitles[base] || cleanBase.replace(/-/g, " "),
    orientation,
    width,
    height,
  });
}

manifest.__realNozzles = realNozzles;
manifest.__realRoPlants = realRoPlants;
manifest.__realVideos = realVideos;

fs.writeFileSync(outManifest, JSON.stringify(manifest, null, 2) + "\n", "utf8");
console.log(
  `Image manifest built: ${realCount} real slots (${realRoPlants.length} RO photos, ${realNozzles.length} nozzle photos, ${realVideos.length} videos).`
);
