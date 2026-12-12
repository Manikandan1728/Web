import { siteConfig } from "@/config/site";
import { getImageAsset, getRealNozzlePhotos } from "./images";

export type GalleryCategory =
  | "All"
  | "Humidification"
  | "RO Plants"
  | "Nozzles"
  | "Videos";

export interface GalleryMediaItem {
  id: string;
  kind: "image" | "video";
  src: string;
  poster?: string;
  orientation?: "landscape" | "portrait";
  width: number;
  height: number;
  category: Exclude<GalleryCategory, "All">;
  caption: string;
  alt: string;
}

const formatCaption = (label: string) =>
  siteConfig.features.confirmedOwnProjects ? `Client project — ${label}` : label;

const realRo01 = getImageAsset("ro-plant-01");
const realRo02 = getImageAsset("ro-plant-02");
const realRo03 = getImageAsset("ro-plant-03");
const realPump01 = getImageAsset("pump-01");
const realNozzles = getRealNozzlePhotos();

const rawGalleryItems: Array<GalleryMediaItem | null> = [
  // 1. Fog video
  {
    id: "video-fogging-ceiling-mill",
    kind: "video",
    src: "/videos/fogging-ceiling-mill.mp4",
    poster: "/videos/fogging-ceiling-mill-poster.webp",
    orientation: "landscape",
    width: 848,
    height: 478,
    category: "Videos",
    caption: formatCaption("Fog from ceiling nozzle lines in a textile mill"),
    alt: "Fog from ceiling nozzle lines in a textile mill",
  },
  // 2. Nozzle installation video
  {
    id: "video-nozzle-line-installation",
    kind: "video",
    src: "/videos/nozzle-line-installation-portrait.mp4",
    poster: "/videos/nozzle-line-installation-poster.webp",
    orientation: "portrait",
    width: 478,
    height: 850,
    category: "Videos",
    caption: formatCaption("Nozzle line installation"),
    alt: "Nozzle line installation",
  },
  // 3. Three real RO photos
  realRo01.src
    ? {
        id: "ro-plant-01",
        kind: "image",
        src: realRo01.src,
        width: realRo01.width,
        height: realRo01.height,
        category: "RO Plants",
        caption: formatCaption("Classic RO plant installation"),
        alt: "Classic RO plant installation",
      }
    : null,
  realRo02.src
    ? {
        id: "ro-plant-02",
        kind: "image",
        src: realRo02.src,
        width: realRo02.width,
        height: realRo02.height,
        category: "RO Plants",
        caption: formatCaption("Classic RO plant installation"),
        alt: "Classic RO plant installation",
      }
    : null,
  realRo03.src
    ? {
        id: "ro-plant-03",
        kind: "image",
        src: realRo03.src,
        width: realRo03.width,
        height: realRo03.height,
        category: "RO Plants",
        caption: formatCaption("Classic RO plant installation"),
        alt: "Classic RO plant installation",
      }
    : null,
  // 4. Pump photo
  realPump01.src
    ? {
        id: "pump-01",
        kind: "image",
        src: realPump01.src,
        width: realPump01.width,
        height: realPump01.height,
        category: "Humidification",
        caption: formatCaption("High-pressure pump unit"),
        alt: "High-pressure pump unit",
      }
    : null,
  // 5. Auto-discovered real/nozzle-*.webp photos (hidden until added)
  ...realNozzles.map((nozzle) => ({
    id: nozzle.id,
    kind: "image" as const,
    src: nozzle.src,
    width: nozzle.width,
    height: nozzle.height,
    category: "Nozzles" as const,
    caption: formatCaption("Fog nozzle"),
    alt: "Fog nozzle",
  })),
  // 6. Spinning hall walkthrough video
  {
    id: "video-spinning-hall-walkthrough",
    kind: "video",
    src: "/videos/spinning-hall-walkthrough-portrait.mp4",
    poster: "/videos/spinning-hall-walkthrough-poster.webp",
    orientation: "portrait",
    width: 360,
    height: 640,
    category: "Videos",
    caption: formatCaption("Spinning hall walkthrough"),
    alt: "Spinning hall walkthrough",
  },
];

export const galleryItems: GalleryMediaItem[] = rawGalleryItems.filter(
  (item): item is GalleryMediaItem => item !== null
);

const orderedFilters: Array<Exclude<GalleryCategory, "All">> = [
  "Humidification",
  "RO Plants",
  "Nozzles",
  "Videos",
];

// Hide any category filter with 0 items
export const galleryCategories: GalleryCategory[] = [
  "All",
  ...orderedFilters.filter((cat) =>
    galleryItems.some((item) => item.category === cat)
  ),
];
