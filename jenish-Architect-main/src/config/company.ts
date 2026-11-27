/**
 * Jenish Architect & Construction - Global Company Configuration
 * 
 * Centralized business details, contact endpoints, and messaging templates.
 * Values can be customized directly or overridden via environment variables.
 */

export const COMPANY_CONFIG = {
  name: "Jenish Architect & Construction",
  shortName: "Jenish A&C",
  legalName: "Jenish Architect & Construction Pvt. Ltd.",
  foundedYear: "2018", // Placeholder indicator provided in UI
  tagline: "Precision Architecture & Turnkey Construction Excellence",
  subTagline: "Bridging visionary spatial design with uncompromising civil craftsmanship.",
  
  // Contact details (Configurable via environment variables)
  phone: import.meta.env.VITE_COMPANY_PHONE || "+91 84890 70346",
  email: import.meta.env.VITE_COMPANY_EMAIL || "jenishconstruction34@gmail.com",
  officeAddress: {
    line1: "Ulanadu P.O., Pandalam",
    line2: "Pathanamthitta District",
    city: "Pandalam",
    state: "Kerala",
    country: "India",
    postalCode: "",
    googleMapsEmbedUrl: "https://www.google.com/maps?q=Pandalam,%20Pathanamthitta,%20Kerala,%20India&output=embed"
  },
  
  // Working Hours
  businessHours: [
    { days: "Monday", hours: "Open 24 Hours" },
    { days: "Tuesday", hours: "Open 24 Hours" },
    { days: "Wednesday", hours: "Open 24 Hours" },
    { days: "Thursday", hours: "Open 24 Hours" },
    { days: "Friday", hours: "Open 24 Hours" },
    { days: "Saturday", hours: "Open 24 Hours" },
    { days: "Sunday", hours: "Open 24 Hours" }
  ],
  
  // WhatsApp Integration
  whatsapp: {
    phone: import.meta.env.VITE_WHATSAPP_PHONE || "918489070346",
    defaultMessage: "Hello Jenish Architect & Construction team, I would like to schedule an architectural consultation and discuss my upcoming construction project."
  },

  // Backend Integration
  api: {
    contactEndpoint: import.meta.env.VITE_CONTACT_API_ENDPOINT || "/api/contact"
  },

  // Social & Professional Profiles
  socials: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    houzz: "https://houzz.com"
  },

  // Disclaimer regarding sample data & placeholders
  dataDisclaimer: "Content marked with [Sample Placeholder] is provided for demonstration of architectural capabilities and layout visualization prior to final client verification."
};
