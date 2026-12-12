import { siteConfig } from "@/config/site";
import {
  getImageAsset,
  getRealNozzlePhotos,
  getRealRoPhotos,
  getRealVideos,
} from "./images";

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

const realRoPhotos = getRealRoPhotos();
const realNozzles = getRealNozzlePhotos();
const realPump01 = getImageAsset("pump-01");
const allVideos = getRealVideos();

const findVideo = (id: string) => allVideos.find((v) => v.id === id);
const knownVideoIds = new Set([
  "fogging-ceiling-mill",
  "nozzle-line-installation-portrait",
  "spinning-hall-walkthrough-portrait",
]);

const videoToGallery = (v: ReturnType<typeof getRealVideos>[number]): GalleryMediaItem => ({
  id: `video-${v.id}`,
  kind: "video",
  src: v.src,
  poster: v.poster,
  orientation: v.orientation,
  width: v.width,
  height: v.height,
  category: "Videos",
  caption: formatCaption(v.title),
  alt: v.title,
});

const fogVideo = findVideo("fogging-ceiling-mill");
const installVideo = findVideo("nozzle-line-installation-portrait");
const spinningVideo = findVideo("spinning-hall-walkthrough-portrait");
const extraVideos = allVideos.filter((v) => !knownVideoIds.has(v.id));

const rawGalleryItems: Array<GalleryMediaItem | null> = [
  fogVideo ? videoToGallery(fogVideo) : null,
  installVideo ? videoToGallery(installVideo) : null,
  ...realRoPhotos.map((ro) => ({
    id: ro.id,
    kind: "image" as const,
    src: ro.src,
    width: ro.width,
    height: ro.height,
    category: "RO Plants" as const,
    caption: formatCaption("Classic RO plant installation"),
    alt: ro.alt,
  })),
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
  spinningVideo ? videoToGallery(spinningVideo) : null,
  ...extraVideos.map(videoToGallery),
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
