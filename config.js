export const ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://thetagcrm.com"
).replace(/\/$/, "");
export const SUPPORT =
  process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "rohitsingh@taskauraglobal.com";
// Each ramp goes from the darkest surface to the lightest highlight.
export const THEMES = [
  {
    id: "cherry",
    en: "Cherry Cola",
    hi: "चेरी कोला",
    role: "Industry selection",
    shades: ["#2B010B", "#540012", "#8F001A", "#D4193C", "#FF6B7A", "#FFE7EA"],
  },
  {
    id: "amethyst",
    en: "Royal Amethyst",
    hi: "रॉयल एमेथिस्ट",
    role: "Industry pages",
    shades: ["#1B092C", "#35114F", "#582084", "#8742CB", "#D099FF", "#F4E6FF"],
  },
  {
    id: "sapphire",
    en: "Midnight Sapphire",
    hi: "मिडनाइट सफ़ायर",
    role: "Benefits and pricing",
    shades: ["#050F25", "#0B234A", "#123E80", "#205FCA", "#80BDFF", "#E1F1FF"],
  },
];
export const DEFAULT_THEME = "cherry";

// The CRM: "Start free trial" and "Sign in" go here. Blank = those buttons open the enquiry form instead.
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL || "").replace(
  /\/+$/,
  "",
);
// Where demo requests go: the address of a "Website form" lead source in your own TAG CRM
// (Lead sources → Website form → "/api/in/…"). Blank = the form prepares an email draft instead.
export const LEAD_URL = process.env.NEXT_PUBLIC_LEAD_URL || "";

// Website industry → business type in the CRM (lib/industries.js there).
const CRM_INDUSTRY = {
  "real-estate": "real_estate",
  saas: "saas",
  education: "education",
  insurance: "insurance",
  "loans-finance": "finance",
  agency: "agency",
  healthcare: "healthcare",
  doctors: "healthcare",
  dermatologists: "healthcare",
  "social-media-agency": "social_media",
  "tech-services": "tech_agency",
  fitness: "fitness",
  travel: "travel",
  automobile: "automobile",
  interiors: "interiors",
  recruitment: "recruitment",
  solar: "solar",
  dentists: "healthcare",
  orthopedists: "healthcare",
  nephrologists: "healthcare",
  hospitals: "healthcare",
  physiotherapy: "healthcare",
  schools: "education",
  coaching: "education",
  lawyers: "other",
  accountants: "other",
  salons: "other",
  events: "other",
  manufacturing: "other",
  other: "other",
};
export const signupUrl = (key, hi) =>
  APP_URL +
  "/signup?industry=" +
  CRM_INDUSTRY[key] +
  "&lang=" +
  (hi ? "hi" : "en");
export const loginUrl = (hi) => APP_URL + "/login?lang=" + (hi ? "hi" : "en");
