export interface PhoneEntry {
  display: string;
  short: string;
  href: string;
  isPrimary: boolean;
}

export interface EmailEntry {
  address: string;
  href: string;
  label: string;
}

export const siteConfig = {
  companyName: "Classic Fogg Equipments",
  secondaryName: "Durga Filter",
  humidificationBrand: "HUMIFOGG Systems",
  roBrand: "Classic RO",
  roSystemName: "Water Guard RO",
  tagline: "Power Saving Humidification",
  positioningLine:
    "Pioneers in power-saving ultra-fogging nozzles and high-pressure pumps for direct humidification in textile mills.",
  address: {
    line1: "No. 55-D, J.K. Complex, Ramaswamy Nagar",
    line2: "V.K. Road, Near Water Tank",
    city: "Coimbatore",
    postalCode: "641 035",
    state: "Tamil Nadu",
    country: "India",
    full: "No. 55-D, J.K. Complex, Ramaswamy Nagar, V.K. Road, Near Water Tank, Coimbatore – 641 035, Tamil Nadu, India",
  },
  hours: {
    display: "Monday – Saturday, 9:00 AM – 6:00 PM. Sunday closed.",
    short: "Mon – Sat: 9:00 AM – 6:00 PM (Sun Closed)",
    schemaOrg: "Mo-Sa 09:00-18:00",
  },
  phones: [
    {
      display: "+91 90434 47080",
      short: "90434 47080",
      href: "tel:+919043447080",
      isPrimary: true,
    },
    {
      display: "+91 90922 35080",
      short: "90922 35080",
      href: "tel:+919092235080",
      isPrimary: false,
    },
  ] satisfies PhoneEntry[],
  whatsapp: {
    number: "919043447080",
    display: "+91 90434 47080",
    confirmation: "{{TODO: Confirm WhatsApp number (+91 90434 47080)}}",
    defaultMessage:
      "Hello Classic Fogg Equipments, I would like to enquire about HUMIFOGG humidification / Classic RO systems.",
  },
  emails: [
    {
      address: "classicfogg007@gmail.com",
      href: "mailto:classicfogg007@gmail.com",
      label: "Sales & Enquiries",
    },
    {
      address: "durgafilters93@gmail.com",
      href: "mailto:durgafilters93@gmail.com",
      label: "Durga Filter & Support",
    },
  ] satisfies EmailEntry[],
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Classic+Fogg+Equipments,+J.K.+Complex,+Ramaswamy+Nagar,+V.K.+Road,+Coimbatore+641035&output=embed",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Classic+Fogg+Equipments+JK+Complex+Ramaswamy+Nagar+VK+Road+Coimbatore+641035",
  // Unconfirmed owner placeholders — NEVER rendered in visitor-facing UI when marked {{TODO}}
  todos: {
    yearEstablished: "{{TODO: Year established}}",
    proprietorName: "{{TODO: Proprietor name}}",
    gstin: "{{TODO: GSTIN}}",
    installationsCount: "{{TODO: Number of installations}}",
    domainName: "{{TODO: Domain name (e.g., https://classicfogg.in)}}",
    geoLatitude: "{{TODO: Latitude}}",
    geoLongitude: "{{TODO: Longitude}}",
    socialLinks: {
      facebook: "{{TODO: Facebook URL}}",
      instagram: "{{TODO: Instagram URL}}",
      linkedin: "{{TODO: LinkedIn URL}}",
      youtube: "{{TODO: YouTube URL}}",
    },
    serviceRegionsConfirmation:
      "{{TODO: Confirm service regions (Coimbatore, Tiruppur, Erode, Salem, Karur, Palladam, Somanur, and across Tamil Nadu)}}",
    companyStory:
      "{{TODO: Add founder/company story, year established, and key milestones for the About Us page.}}",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://classicfogg.in",
  features: {
    showClients: false,
    confirmedOwnProjects: false,
  },
  web3forms: {
    endpoint: "https://api.web3forms.com/submit",
  },
  buildDate: "12 December 2026",
} as const;

export function isConfiguredValue(value?: string | null): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.includes("{{TODO") && !trimmed.includes("TODO:");
}

export function buildWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || siteConfig.whatsapp.defaultMessage);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${text}`;
}
