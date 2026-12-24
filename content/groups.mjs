// The kinds of business, for the lists of links. Every industry key is in exactly one group.
export const groups = [
  [
    "Health",
    "स्वास्थ्य",
    [
      "healthcare",
      "doctors",
      "dentists",
      "dermatologists",
      "orthopedists",
      "nephrologists",
      "physiotherapy",
      "hospitals",
    ],
  ],
  ["Education", "शिक्षा", ["schools", "coaching", "education"]],
  ["Property and home", "प्रॉपर्टी और घर", ["real-estate", "interiors", "solar"]],
  [
    "Finance and law",
    "फ़ाइनेंस और कानून",
    ["insurance", "loans-finance", "accountants", "lawyers"],
  ],
  [
    "Agencies and technology",
    "एजेंसी और टेक्नोलॉजी",
    ["agency", "social-media-agency", "tech-services", "saas", "recruitment"],
  ],
  [
    "Shops, services and sales",
    "दुकान, सर्विस और सेल्स",
    [
      "fitness",
      "salons",
      "travel",
      "events",
      "automobile",
      "manufacturing",
      "other",
    ],
  ],
];
export const isHealth = (key) => groups[0][2].includes(key);
export const groupOf = (key) => groups.find((g) => g[2].includes(key));
export const guidePath = (hi) => (hi ? "/hi" : "") + "/crm-for-business";
