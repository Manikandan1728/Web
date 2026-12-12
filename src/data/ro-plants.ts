import type { FaqItem } from "./faq";

export interface RoCapacityOption {
  value: string;
  capacityLabel: string;
  segmentLabel: string;
  typicalUse: string;
}

export interface RoUvRow {
  contaminant: string;
  whatItIs: string;
  classicRo: boolean;
  uvPurifier: boolean;
}

export const roHeroFacts: string[] = [
  "10 to 2,000 L/h",
  "Feed TDS up to 2,000 ppm",
  "220 to 440 V AC",
  "Recovery 20%",
];

export const roCapacityModels: RoCapacityOption[] = [
  {
    value: "10",
    capacityLabel: "10 L/h",
    segmentLabel: "Domestic",
    typicalUse: "Homes",
  },
  {
    value: "250",
    capacityLabel: "250 L/h",
    segmentLabel: "Commercial",
    typicalUse: "Small offices and canteens",
  },
  {
    value: "500",
    capacityLabel: "500 L/h",
    segmentLabel: "Commercial",
    typicalUse: "Hostels and institutions",
  },
  {
    value: "1,000",
    capacityLabel: "1,000 L/h",
    segmentLabel: "Industrial",
    typicalUse: "Factories and industry",
  },
  {
    value: "2,000",
    capacityLabel: "2,000 L/h",
    segmentLabel: "Industrial",
    typicalUse: "Factories and industry",
  },
];

export const roPlantComponents = [
  {
    title: "Pressure vessel",
    detail: "Pre-treatment vessel for sediment and turbidity removal.",
  },
  {
    title: "Filter housings",
    detail: "Cartridge housings protecting high-pressure RO membranes.",
  },
  {
    title: "RO membranes",
    detail: "Stainless steel skid assemblies reducing dissolved salts.",
  },
  {
    title: "High-pressure pump",
    detail: "Multi-stage vertical pump driving feed water across membranes.",
  },
  {
    title: "Chemical dosing",
    detail: "Dosing tank and pump setup to help prevent membrane scaling.",
  },
  {
    title: "Flow meters & pressure gauges",
    detail: "Skid-mounted indicators to monitor permeate flow and pressure.",
  },
  {
    title: "Control panel",
    detail: "Panel switchgear for pump operation and plant safety.",
  },
] as const;

export const roProcessSteps = [
  "Raw water",
  "Pre-treatment",
  "High-pressure pump & RO membrane",
  "Treated water",
] as const;

export const roProcessCaption =
  "Typical process; the design depends on your feed water.";

export const roBenefitChips: string[] = [
  "Better drinking water taste",
  "Removes unpleasant odour",
  "Makes stored & hard water safer to drink",
  "No bleaching powder or chlorine added",
  "Easy to maintain",
  "No need to buy mineral water",
];

export const roBenefitsSummary =
  "Reduces dissolved salts, bacteria and viruses. No bleaching powder or chlorine added to purify the water.";

export const roBenefitsFootnote =
  "Results depend on feed water quality and maintenance.";

export const roSpecifications = [
  {
    parameter: "Output",
    value: "10 / 250 / 500 / 1,000 / 2,000 litres per hour*",
  },
  {
    parameter: "Max. feed water TDS",
    value: "500 ppm / 2,000 ppm*",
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
  "*Capacity varies with TDS and hardness of the feed water. Call us to confirm for your water.";

export const roVsUvComparison: RoUvRow[] = [
  { contaminant: "Sodium", whatItIs: "Dissolved salt", classicRo: true, uvPurifier: false },
  { contaminant: "Calcium", whatItIs: "Hardness mineral", classicRo: true, uvPurifier: false },
  { contaminant: "Magnesium", whatItIs: "Hardness mineral", classicRo: true, uvPurifier: false },
  { contaminant: "Lead", whatItIs: "Heavy metal", classicRo: true, uvPurifier: false },
  { contaminant: "Copper", whatItIs: "Trace metal", classicRo: true, uvPurifier: false },
  { contaminant: "Nitrate", whatItIs: "Dissolved ion", classicRo: true, uvPurifier: false },
  { contaminant: "Bacteria", whatItIs: "Microorganism", classicRo: true, uvPurifier: true },
  { contaminant: "Pyrogen", whatItIs: "Microbial byproduct", classicRo: true, uvPurifier: false },
  { contaminant: "Virus", whatItIs: "Microscopic pathogen", classicRo: true, uvPurifier: false },
  { contaminant: "Fluoride", whatItIs: "Dissolved ion", classicRo: true, uvPurifier: false },
  { contaminant: "Arsenic", whatItIs: "Toxic metalloid", classicRo: true, uvPurifier: false },
];

export const roComparisonFootnote =
  "Results depend on feed water quality and maintenance.";

export const roFaqItems: FaqItem[] = [
  {
    id: "ro-which-capacity",
    question: "Which capacity do I need?",
    answer:
      "Required capacity depends on your daily water consumption and peak flow demand. Call our Coimbatore team so we can suggest an appropriate plant size.",
  },
  {
    id: "ro-what-is-tds",
    question: "What is TDS and why does it matter?",
    answer:
      "TDS stands for Total Dissolved Solids measured in ppm. Brochure systems support feed water TDS of 500 ppm or 2,000 ppm, which affects membrane sizing and recovery.",
  },
  {
    id: "ro-hard-water",
    question: "Can RO handle hard water?",
    answer:
      "Yes, RO reduces dissolved salts and hardness minerals, though plant output varies with feed water TDS and hardness. Call us to confirm suitability for your raw water.",
  },
  {
    id: "ro-service-frequency",
    question: "How often does an RO plant need service?",
    answer:
      "Service frequency depends on feed water quality, daily running hours, and pre-filtration maintenance. Ask our team about scheduled cartridge and membrane checks.",
  },
  {
    id: "ro-how-to-get-price",
    question: "How do I get a price?",
    answer:
      "Call +91 90434 47080, click Request price on your chosen capacity to send a pre-filled WhatsApp message, or submit your requirement through our Contact form.",
  },
];
