// Facts about the business for the Privacy, Terms, Refund and Contact pages.
// Fill in every empty value, then rebuild. While any is empty, the pages show a marked gap
// and ask search engines not to list them. Have the pages checked by a lawyer before launch.
export const business = {
  brand: "TaskAura Global",
  updated: "20 December 2026",
  legalName: "TaskAura Global Consultancy Private Limited", // registered name, e.g. "TaskAura Global Pvt. Ltd."
  address: "45 Kumar Khadi, Marimata Square, Indore, Madhya Pradesh 452006", // full registered or office address with PIN code
  phone: "", // optional: shown on the Contact page once filled in, e.g. "+91 98765 43210"
  hours: "Monday to Friday, 10 AM to 8 PM IST", // e.g. "Monday to Saturday, 10 AM to 7 PM IST"
  grievanceOfficer: "Rohit Singh Thakur", // the person who answers privacy complaints
  courts: "Indore, Madhya Pradesh", // city whose courts handle disputes
  hosting: "Amazon Web Services (AWS)", // where the CRM and its data are hosted, e.g. "Amazon Web Services, Mumbai"
  retention: "90 days", // how long data is kept after an account closes, e.g. "90 days"
};
const optional = ["phone"];
export const missing = Object.keys(business).filter(
  (k) => !business[k] && !optional.includes(k),
);
