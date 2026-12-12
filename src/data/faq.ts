export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "do-i-need-plant-room",
    question: "Is a plant room or ducting needed?",
    answer:
      "No. HUMIFOGG direct humidification requires no plant room, air ducts, or duct insulation.",
  },
  {
    id: "how-much-power-save",
    question: "How much power can my mill save?",
    answer:
      "Direct fogging cuts humidification power costs by up to 90% and installation costs by up to 70%.",
  },
  {
    id: "modify-existing-plant",
    question: "Can you retrofit my existing humidification plant?",
    answer:
      "Yes. Modifying your supply plant yields up to 70% spray pump energy saving and about 30% fan saving.",
  },
  {
    id: "wet-machines-or-yarn",
    question: "Will fogging wet yarn or textile machinery?",
    answer:
      "No. Ultra-fine droplets evaporate quickly in the department air before settling on machines, yarn, or floors.",
  },
  {
    id: "service-and-amc",
    question: "Do you provide installation and ongoing service?",
    answer:
      "Yes. We supply, install, automate, and service nozzles, pumps, water treatment, and controllers.",
  },
];
