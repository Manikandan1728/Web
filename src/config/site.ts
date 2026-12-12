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
  companyName: "Classic Fogg & Aircool Systems",
  shortName: "Classic Fogg",
  gstin: "33AQWPV9176A1Z7",
  humidificationBrand: "HUMIFOGG Systems",
  roBrand: "Classic RO",
  roSystemName: "Water Guard RO",
  tagline: "Power Saving Humidification",
  positioningLine:
    "Pioneers in power-saving ultra-fogging nozzles and high-pressure pumps for direct humidification in textile mills.",
  address: {
    line1: "No. 39-B, Bharathy Nagar, Vilankurichi Road",
    line2: "Peelamedu (Opp.) Water Tank",
    city: "Coimbatore",
    postalCode: "641 004",
    schemaPostalCode: "641004",
    state: "Tamil Nadu",
    country: "India",
    full: "No. 39-B, Bharathy Nagar, Vilankurichi Road, Peelamedu (Opp.) Water Tank, Coimbatore - 641 004, Tamil Nadu, India",
  },
  hours: {
    display: "Monday - Saturday, 9:00 AM - 6:00 PM. Sunday closed.",
    short: "Mon - Sat: 9:00 AM - 6:00 PM (Sun Closed)",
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
    defaultMessage:
      "Hello Classic Fogg & Aircool Systems, I would like to enquire about HUMIFOGG humidification / Classic RO systems.",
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
      label: "Support & Enquiries",
    },
  ] satisfies EmailEntry[],
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=No+39-B+Bharathy+Nagar+Vilankurichi+Road+Peelamedu+Coimbatore+641004&output=embed",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=No+39-B+Bharathy+Nagar+Vilankurichi+Road+Peelamedu+Coimbatore+641004",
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

// Unconfirmed owner placeholders — exported separately so client JS bundles never include {{TODO strings
export const siteTodos = {
  whatsappConfirmation: "{{TODO: Confirm WhatsApp number (+91 90434 47080)}}",
  yearEstablished: "{{TODO: Year established}}",
  proprietorName: "{{TODO: Proprietor name}}",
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
  secondAddress: "{{TODO: Second address (hidden until confirmed)}}",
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
