// Real customer reviews and logos. The two sections stay hidden until something is added here.
// Add only real customers who said yes in writing, and keep their message. The build check refuses
// anything without `permission`: the date they agreed, such as "2027-01-15".
//
// Review: { name: "", role: "Owner", company: "", city: "", text: "", hi: "", permission: "", only: [] }
//   text: their own words. hi: the Hindi version, optional. only: page keys, such as ["dentists"]; leave it out for every page.
// Logo:   { name: "", file: "/logos/name.webp", permission: "", only: [] }
//   Put the picture in public/logos/.
export const reviews = [];
export const logos = [];

// What early customers get. Change the words here, or set `on: false` to hide the section.
export const early = {
  on: true,
  en: [
    "We bring in your Excel list for you",
    "We set up your call steps to match your business",
    "We show your team how to use it on a video call",
  ],
  hi: [
    "आपकी Excel सूची हम CRM में डालेंगे",
    "आपके काम के हिसाब से कॉल के स्टेप हम सेट करेंगे",
    "वीडियो कॉल पर आपकी टीम को चलाना सिखाएँगे",
  ],
};

// Which set of sample screens each group of businesses shows (public/screens).
export const screenSet = (group) =>
  ({
    Health: "health",
    Education: "education",
    "Property and home": "property",
  })[group] || "sales";
