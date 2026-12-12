export type ImageSlotId =
  | "hero-mill"
  | "nozzle-01"
  | "nozzle-02"
  | "nozzle-03"
  | "nozzle-04"
  | "nozzle-05"
  | "nozzle-06"
  | "pump-01"
  | "pump-02"
  | "controller-01"
  | "install-01"
  | "install-02"
  | "install-03"
  | "install-04"
  | "install-05"
  | "install-06"
  | "install-07"
  | "install-08"
  | "ro-domestic"
  | "ro-250lph"
  | "ro-500lph"
  | "ro-1000lph"
  | "ro-2000lph"
  | "ro-plant-01"
  | "ro-plant-02"
  | "ro-plant-03";

export interface ImageSlotDefinition {
  id: ImageSlotId;
  filename: string;
  width: number;
  height: number;
  alt: string;
  isStock: boolean;
}

export const imageSlots: Record<ImageSlotId, ImageSlotDefinition> = {
  "hero-mill": {
    id: "hero-mill",
    filename: "hero-mill.webp",
    width: 1280,
    height: 720,
    alt: "Textile spinning and weaving mill hall equipped with overhead direct fogging lines",
    isStock: true,
  },
  "nozzle-01": {
    id: "nozzle-01",
    filename: "nozzle-01.webp",
    width: 800,
    height: 800,
    alt: "Close-up of a brass and stainless-steel ultra-fogging nozzle",
    isStock: true,
  },
  "nozzle-02": {
    id: "nozzle-02",
    filename: "nozzle-02.webp",
    width: 800,
    height: 800,
    alt: "High-pressure ultra-fogging nozzle emitting a fine cone of evaporative mist",
    isStock: true,
  },
  "nozzle-03": {
    id: "nozzle-03",
    filename: "nozzle-03.webp",
    width: 800,
    height: 800,
    alt: "High-pressure fog nozzle mounted onto a stainless steel header line",
    isStock: true,
  },
  "nozzle-04": {
    id: "nozzle-04",
    filename: "nozzle-04.webp",
    width: 1000,
    height: 1000,
    alt: "Fine water mist dispersion from an industrial fogging assembly",
    isStock: true,
  },
  "nozzle-05": {
    id: "nozzle-05",
    filename: "nozzle-05.webp",
    width: 1000,
    height: 1000,
    alt: "Micro-droplet water dispersion illustrating evaporative cooling",
    isStock: true,
  },
  "nozzle-06": {
    id: "nozzle-06",
    filename: "nozzle-06.webp",
    width: 1000,
    height: 1000,
    alt: "Fine water droplet atomisation in motion",
    isStock: true,
  },
  "pump-01": {
    id: "pump-01",
    filename: "pump-01.webp",
    width: 1000,
    height: 849,
    alt: "High-pressure pump unit",
    isStock: false,
  },
  "pump-02": {
    id: "pump-02",
    filename: "pump-02.webp",
    width: 1000,
    height: 1000,
    alt: "Multi-stage industrial water pump station and distribution headers",
    isStock: true,
  },
  "controller-01": {
    id: "controller-01",
    filename: "controller-01.webp",
    width: 1000,
    height: 1000,
    alt: "Industrial DIN-rail automation and humidity control panel assembly",
    isStock: true,
  },
  "install-01": {
    id: "install-01",
    filename: "install-01.webp",
    width: 1600,
    height: 1000,
    alt: "Overhead fogging lines inside a textile weaving department",
    isStock: true,
  },
  "install-02": {
    id: "install-02",
    filename: "install-02.webp",
    width: 1600,
    height: 1000,
    alt: "Modified air-washer supply chamber fitted with ultra-fogging manifolds",
    isStock: true,
  },
  "install-03": {
    id: "install-03",
    filename: "install-03.webp",
    width: 1600,
    height: 1000,
    alt: "Spinning department floor with ambient mist humidification",
    isStock: true,
  },
  "install-04": {
    id: "install-04",
    filename: "install-04.webp",
    width: 1600,
    height: 1000,
    alt: "Modern textile production floor with overhead utility piping",
    isStock: true,
  },
  "install-05": {
    id: "install-05",
    filename: "install-05.webp",
    width: 1600,
    height: 1000,
    alt: "Textile winding and yarn handling machinery line",
    isStock: true,
  },
  "install-06": {
    id: "install-06",
    filename: "install-06.webp",
    width: 1600,
    height: 1000,
    alt: "Textile warehouse and bale storage bay with overhead fogging lines",
    isStock: true,
  },
  "install-07": {
    id: "install-07",
    filename: "install-07.webp",
    width: 1600,
    height: 1000,
    alt: "Clamped stainless steel and copper high-pressure mist header lines",
    isStock: true,
  },
  "install-08": {
    id: "install-08",
    filename: "install-08.webp",
    width: 1600,
    height: 1000,
    alt: "High-pressure pump skid paired with water filtration vessels",
    isStock: true,
  },
  "ro-domestic": {
    id: "ro-domestic",
    filename: "ro-domestic.webp",
    width: 1000,
    height: 1000,
    alt: "Wall-mounted 10 LPH domestic reverse osmosis water purifier",
    isStock: true,
  },
  "ro-250lph": {
    id: "ro-250lph",
    filename: "ro-250lph.webp",
    width: 1000,
    height: 1000,
    alt: "250 LPH commercial skid-mounted RO water purification system",
    isStock: true,
  },
  "ro-500lph": {
    id: "ro-500lph",
    filename: "ro-500lph.webp",
    width: 1000,
    height: 1000,
    alt: "500 LPH commercial RO water purification plant with twin FRP vessels",
    isStock: true,
  },
  "ro-1000lph": {
    id: "ro-1000lph",
    filename: "ro-1000lph.webp",
    width: 1000,
    height: 1000,
    alt: "Industrial FRP filtration vessels and multi-stage water treatment piping",
    isStock: true,
  },
  "ro-2000lph": {
    id: "ro-2000lph",
    filename: "ro-2000lph.webp",
    width: 1000,
    height: 1000,
    alt: "Crystal-clear purified drinking water from high-capacity RO filtration",
    isStock: true,
  },
  "ro-plant-01": {
    id: "ro-plant-01",
    filename: "ro-plant-01.webp",
    width: 1000,
    height: 918,
    alt: "RO plant with blue pressure vessel, stainless steel RO skid and dosing tank",
    isStock: false,
  },
  "ro-plant-02": {
    id: "ro-plant-02",
    filename: "ro-plant-02.webp",
    width: 1000,
    height: 792,
    alt: "RO plant with beige pressure vessel, two blue filter housings, vertical pump and control panel",
    isStock: false,
  },
  "ro-plant-03": {
    id: "ro-plant-03",
    filename: "ro-plant-03.webp",
    width: 1000,
    height: 724,
    alt: "RO plant with blue pressure vessel, stainless steel skid with flow meters and dosing pump",
    isStock: false,
  },
};

export interface ResolvedImageEntry {
  src: string | null;
  sourceLayer: "real" | "stock" | "placeholder";
  width: number;
  height: number;
  alt: string;
}

export interface RealPhotoAsset {
  id: string;
  filename: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export type RealNozzleAsset = RealPhotoAsset;

export interface RealVideoAsset {
  id: string;
  filename: string;
  src: string;
  poster: string;
  title: string;
  orientation: "landscape" | "portrait";
  width: number;
  height: number;
}

import manifestJson from "./image-manifest.json";

const rawManifest = manifestJson as Record<string, unknown>;

export function getImageAsset(id: ImageSlotId): ResolvedImageEntry {
  const entry = rawManifest[id] as ResolvedImageEntry | undefined;
  return (
    entry || {
      src: null,
      sourceLayer: "placeholder",
      width: imageSlots[id]?.width || 1000,
      height: imageSlots[id]?.height || 750,
      alt: imageSlots[id]?.alt || "Classic Fogg & Aircool Systems image",
    }
  );
}

export function getRealNozzlePhotos(): RealPhotoAsset[] {
  const list = rawManifest.__realNozzles;
  return Array.isArray(list) ? (list as RealPhotoAsset[]) : [];
}

export function getRealRoPhotos(): RealPhotoAsset[] {
  const list = rawManifest.__realRoPlants;
  return Array.isArray(list) ? (list as RealPhotoAsset[]) : [];
}

export function getRealVideos(): RealVideoAsset[] {
  const list = rawManifest.__realVideos;
  return Array.isArray(list) ? (list as RealVideoAsset[]) : [];
}
