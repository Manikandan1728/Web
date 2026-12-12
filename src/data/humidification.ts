export interface KeyStat {
  prefix?: string;
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface ComparisonRow {
  feature: string;
  conventional: string;
  humifogg: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface HumidificationSectionData {
  id: string;
  label: string;
  heading: string;
  summary: string;
  bullets: string[];
  mediaType: "video" | "image" | "none";
  mediaSrc?: string;
  mediaPoster?: string;
  mediaOrientation?: "landscape" | "portrait";
  mediaCaption?: string;
  mediaWidth?: number;
  mediaHeight?: number;
}

export const keyStats: KeyStat[] = [
  {
    prefix: "Up to ",
    value: 90,
    suffix: "%",
    label: "Power Cost Saving",
    sublabel: "Versus conventional plants",
  },
  {
    prefix: "Up to ",
    value: 70,
    suffix: "%",
    label: "Lower Install Cost",
    sublabel: "No plant room or ducts",
  },
  {
    prefix: "±",
    value: 1,
    suffix: "%",
    label: "Humidity Accuracy",
    sublabel: "Automatic sensor control",
  },
  {
    prefix: "Up to ",
    value: 70,
    suffix: "%",
    label: "Pump Energy Saving",
    sublabel: "On plant modification",
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    feature: "Plant room",
    conventional: "Dedicated plant room",
    humifogg: "Not required",
  },
  {
    feature: "Ducts & insulation",
    conventional: "Required",
    humifogg: "Not required",
  },
  {
    feature: "Power consumption",
    conventional: "High fan and pump load",
    humifogg: "Up to 90% lower power",
  },
  {
    feature: "Installation cost",
    conventional: "High civil and duct cost",
    humifogg: "Up to 70% lower cost",
  },
  {
    feature: "Humidity control",
    conventional: "Manual or coarse",
    humifogg: "Automatic ±1% accuracy",
  },
];

export const howItWorksSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Site Survey",
    description: "Inspect hall area, target humidity, and water quality.",
  },
  {
    step: 2,
    title: "System Design",
    description: "Size nozzles, high-pressure pump lines, and zone layout.",
  },
  {
    step: 3,
    title: "Install & Treat Water",
    description: "Fit mist lines with pre-treatment to prevent scaling.",
  },
  {
    step: 4,
    title: "Automate & Service",
    description: "Commission ±1% controllers and support ongoing upkeep.",
  },
];

export const textileDepartments = [
  { name: "Spinning" },
  { name: "Weaving" },
  { name: "Knitting" },
  { name: "Packing Hall" },
  { name: "Winding" },
];

export const humidificationSections: HumidificationSectionData[] = [
  {
    id: "direct-humidification",
    label: "Direct Humidification",
    heading: "Direct Humidification System",
    summary:
      "Ultra-fogging nozzles raise humidity and cool halls directly without a plant room.",
    bullets: [
      "Up to 90% power cost saving versus conventional plants",
      "Up to 70% lower installation cost",
      "No plant room, ducts, or duct insulation needed",
      "Suited for spinning, weaving, knitting, and packing halls",
    ],
    mediaType: "video",
    mediaSrc: "/videos/fogging-ceiling-mill.mp4",
    mediaPoster: "/videos/fogging-ceiling-mill-poster.webp",
    mediaOrientation: "landscape",
    mediaCaption: "Fog from ceiling nozzle lines in a textile mill",
  },
  {
    id: "plant-modification",
    label: "Plant Modification",
    heading: "Plant Modification with Fogging",
    summary:
      "Upgrade existing supply plants with ultra-fog nozzles and keep your ducts.",
    bullets: [
      "Up to 70% energy saving on spray pumps",
      "About 30% fan saving via wider eliminator pitch",
      "Or gain about 30% more department airflow",
      "Keep existing supply chamber and lower running cost",
    ],
    mediaType: "video",
    mediaSrc: "/videos/nozzle-line-installation-portrait.mp4",
    mediaPoster: "/videos/nozzle-line-installation-poster.webp",
    mediaOrientation: "portrait",
    mediaCaption: "Nozzle line installation",
  },
  {
    id: "nozzles-and-pumps",
    label: "Nozzles & Pumps",
    heading: "Fog Nozzles & High-Pressure Pumps",
    summary:
      "Fine-atomising nozzles evaporate quickly without wetting yarn or looms.",
    bullets: [
      "Ultra-fine mist evaporates rapidly in hall air",
      "Zero floor or machine wetting",
      "Industrial high-pressure pumps and manifold lines",
      "Water treatment prevents mineral nozzle scaling",
    ],
    mediaType: "image",
    mediaSrc: "/images/real/pump-01.webp",
    mediaWidth: 1000,
    mediaHeight: 849,
    mediaCaption: "High-pressure pump unit",
  },
  {
    id: "automation",
    label: "Automation",
    heading: "Automation & Controllers",
    summary:
      "Sensor-driven panels hold department humidity steady across every shift.",
    bullets: [
      "Maintains humidity within ±1% accuracy",
      "Automatic zone on/off switching",
      "Continuous digital RH and temperature monitoring",
      "Prevents manual valve waste and over-humidification",
    ],
    mediaType: "none",
  },
];
