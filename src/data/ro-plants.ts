export interface RoUvRow {
  contaminant: string;
  whatItIs: string;
  waterGuardRo: boolean;
  uvPurifier: boolean;
}

export const roBenefitChips: string[] = [
  "Better drinking water taste",
  "Removes bacteria and viruses",
  "Removes dissolved salts & hardness",
  "Clear ice & great beverages",
  "Removes unpleasant odour",
  "Zero chemical treatment needed",
];

export const roSpecifications = [
  {
    parameter: "Output",
    value: "10 / 250 / 500 / 1,000 / 2,000 litres per hour*",
  },
  {
    parameter: "Max. feed water TDS",
    value: "500 ppm / 2,000 ppm",
  },
  {
    parameter: "Recovery of water",
    value: "20%",
  },
  {
    parameter: "Voltage",
    value: "220–440 V AC",
  },
];

export const roCapacityFootnote =
  "*Capacity may vary depending on TDS and hardness of feed water.";

export const roCapacityChips = [
  { capacity: "10 L/h", label: "Domestic RO", use: "Homes & small offices" },
  { capacity: "250 L/h", label: "Commercial RO", use: "Offices & canteens" },
  { capacity: "500 L/h", label: "Commercial RO", use: "Hostels & schools" },
  { capacity: "1,000 L/h", label: "Industrial RO", use: "Factories & mills" },
  { capacity: "2,000 L/h", label: "Industrial RO", use: "Large industrial sites" },
];

export const roVsUvComparison: RoUvRow[] = [
  { contaminant: "Sodium", whatItIs: "Dissolved salt", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Calcium", whatItIs: "Hardness mineral", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Magnesium", whatItIs: "Hardness mineral", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Lead", whatItIs: "Heavy metal", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Copper", whatItIs: "Trace metal", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Nitrate", whatItIs: "Dissolved ion", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Bacteria", whatItIs: "Microorganism", waterGuardRo: true, uvPurifier: true },
  { contaminant: "Pyrogen", whatItIs: "Microbial byproduct", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Virus", whatItIs: "Microscopic pathogen", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Fluoride", whatItIs: "Dissolved ion", waterGuardRo: true, uvPurifier: false },
  { contaminant: "Arsenic", whatItIs: "Toxic metalloid", waterGuardRo: true, uvPurifier: false },
];

export const roComparisonFootnote =
  "Results depend on feed water quality and correct maintenance.";
