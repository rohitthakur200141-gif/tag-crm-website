// Every feature of each plan, for the "See all features" window (components/Features.jsx): [heading, icon, colour, lines].
// Keep it in step with PLANS in the CRM's lib/plans.js, and list only what works today.
import { plans } from "../pricing.mjs";

const off =
  plans.percentOff + "% off for " + plans.discountAt + " or more users";
const offHi =
  plans.discountAt + " या ज़्यादा यूज़र पर " + plans.percentOff + "% छूट";

export const planTone = { calling: "teal", team: "blue", business: "gold" };
// A line [text, plan] opens that plan's list.
export const features = {
  en: {
    calling: [
      [
        "Main features",
        "star",
        "teal",
        [
          "Tap-to-call queue using your own phone and SIM",
          "Import Excel, CSV, PDF, photos and contacts",
          "Lead scores, so you know who to call first",
          "Follow-up reminders on laptop and phone",
        ],
      ],
      [
        "Calling",
        "phone",
        "green",
        [
          "Call from your laptop with Phone Link, or scan to dial",
          "Quick “How did it go?” after every call, with call time",
          "Brief before each call, and tidy notes after it",
          "Call-again reminder when nobody picks up",
          "Spoken reminders when a call is due",
          "Warning before you book two calls at the same time",
        ],
      ],
      [
        "Leads",
        "users",
        "blue",
        [
          "Paste thousands of leads at once",
          "Leads from your website form, Facebook, Instagram and Google ads",
          "Leads from IndiaMART and JustDial",
          "Duplicate numbers found and merged",
          "Tags, filters and changes to many leads at once",
          "Your own lead stages and fields",
          "Full call history on every lead",
          "Export to Excel any time",
        ],
      ],
      [
        "Selling",
        "card",
        "orange",
        [
          "Deals board with sales forecast",
          "Quotations, invoices and receipts",
          "Brochure links that show when the customer opened them",
          "Calendar for visits, demos and meetings",
          "Message templates for WhatsApp, email and SMS",
          "Customer page to see documents and ask for help",
          "EMI calculator",
        ],
      ],
      [
        "Reports and safety",
        "chart",
        "violet",
        [
          "Call, lead and sales reports",
          "English and 9 Indian languages",
          "Two-step sign-in",
          "Connect other apps with Zapier, Make or our API",
        ],
      ],
    ],
    team: [
      [
        "Main features",
        "star",
        "blue",
        [
          ["Everything in Calling", "calling"],
          "Add callers, managers and admins",
          "Give leads to each caller, or share them automatically",
          "See who is calling right now",
        ],
      ],
      [
        "Your people",
        "users",
        "green",
        [
          "Make teams, each with its own manager",
          "Callers see only their own leads",
          "Move all leads to someone else when a person leaves",
          "Give tasks to anyone in the team",
        ],
      ],
      [
        "Sharing leads",
        "share",
        "pink",
        [
          "New leads shared in turns (round-robin)",
          "Rules, such as “City is Pune goes to Amit”",
          "Give one lead source to one person",
        ],
      ],
      [
        "For managers",
        "chart",
        "violet",
        [
          "Every lead and call in one place",
          "Reports for each person",
          "Monthly sales targets",
          "Location check-in when someone reaches a visit",
          "Record of important changes and who made them",
        ],
      ],
      ["Saving", "tag", "orange", [off]],
    ],
    business: [
      [
        "Main features",
        "star",
        "gold",
        [
          ["Everything in Team", "team"],
          "Additional features made for your business",
          "Dialer inside the CRM, on laptop and phone",
          "One expert to plan it with you",
        ],
      ],
      [
        "What we can build for you",
        "bolt",
        "violet",
        [
          "Call recording and AI call summary in Hindi and English",
          "Your company number shown to every lead",
          "Direct connection to 99acres, MagicBricks and Housing",
          "WhatsApp, Instagram and other automations",
          "Connection to the other software you use",
        ],
      ],
    ],
  },
  hi: {
    calling: [
      [
        "मुख्य फ़ीचर",
        "star",
        "teal",
        [
          "अपने फ़ोन और सिम से एक टैप में कॉल",
          "Excel, CSV, PDF, फ़ोटो और कॉन्टैक्ट से लीड जोड़ें",
          "लीड स्कोर, ताकि पता रहे पहले किसे कॉल करना है",
          "लैपटॉप और फ़ोन पर फ़ॉलो-अप रिमाइंडर",
        ],
      ],
      [
        "कॉलिंग",
        "phone",
        "green",
        [
          "Phone Link से लैपटॉप से कॉल करें, या स्कैन करके डायल करें",
          "हर कॉल के बाद तुरंत लिखें कि बात कैसी रही, कॉल के समय के साथ",
          "कॉल से पहले छोटी जानकारी, और बाद में साफ़ नोट्स",
          "कोई फ़ोन न उठाए तो दोबारा कॉल का रिमाइंडर",
          "कॉल का समय होने पर बोलकर याद दिलाए",
          "एक ही समय पर दो कॉल रखने से पहले बताए",
        ],
      ],
      [
        "लीड",
        "users",
        "blue",
        [
          "हज़ारों लीड एक साथ पेस्ट करें",
          "वेबसाइट फ़ॉर्म, Facebook, Instagram और Google विज्ञापन से लीड",
          "IndiaMART और JustDial से लीड",
          "एक ही नंबर दो बार हो तो ढूँढकर जोड़ दे",
          "टैग, फ़िल्टर और कई लीड में एक साथ बदलाव",
          "आपके अपने लीड स्टेज और फ़ील्ड",
          "हर लीड की पूरी कॉल हिस्ट्री",
          "कभी भी Excel में डाउनलोड करें",
        ],
      ],
      [
        "बिक्री",
        "card",
        "orange",
        [
          "डील बोर्ड, बिक्री के अनुमान के साथ",
          "कोटेशन, इनवॉइस और रसीदें",
          "ब्रोशर लिंक, जो बताए कि ग्राहक ने कब खोला",
          "विज़िट, डेमो और मीटिंग का कैलेंडर",
          "WhatsApp, ईमेल और SMS के तैयार संदेश",
          "ग्राहक का अपना पेज: दस्तावेज़ देखें और मदद माँगें",
          "EMI कैलकुलेटर",
        ],
      ],
      [
        "रिपोर्ट और सुरक्षा",
        "chart",
        "violet",
        [
          "कॉल, लीड और बिक्री की रिपोर्ट",
          "अंग्रेज़ी और 9 भारतीय भाषाएँ",
          "दो स्टेप में साइन इन",
          "Zapier, Make या हमारी API से दूसरे ऐप जोड़ें",
        ],
      ],
    ],
    team: [
      [
        "मुख्य फ़ीचर",
        "star",
        "blue",
        [
          ["Calling के सभी फ़ीचर", "calling"],
          "कॉलर, मैनेजर और एडमिन जोड़ें",
          "हर कॉलर को लीड दें, या अपने आप बाँटें",
          "देखें कि अभी कौन कॉल कर रहा है",
        ],
      ],
      [
        "आपकी टीम",
        "users",
        "green",
        [
          "टीम बनाएँ, हर टीम का अपना मैनेजर",
          "कॉलर को सिर्फ़ अपनी लीड दिखें",
          "कोई काम छोड़े तो उसकी सारी लीड किसी और को दें",
          "टीम में किसी को भी काम सौंपें",
        ],
      ],
      [
        "लीड बाँटना",
        "share",
        "pink",
        [
          "नई लीड बारी-बारी से सबको मिलें",
          "नियम बनाएँ, जैसे “शहर पुणे हो तो अमित को”",
          "एक जगह से आने वाली लीड एक ही व्यक्ति को दें",
        ],
      ],
      [
        "मैनेजर के लिए",
        "chart",
        "violet",
        [
          "हर लीड और कॉल एक ही जगह",
          "हर व्यक्ति की रिपोर्ट",
          "हर महीने का सेल्स टारगेट",
          "विज़िट पर पहुँचने पर लोकेशन चेक-इन",
          "ज़रूरी बदलाव किसने किए, इसका रिकॉर्ड",
        ],
      ],
      ["बचत", "tag", "orange", [offHi]],
    ],
    business: [
      [
        "मुख्य फ़ीचर",
        "star",
        "gold",
        [
          ["Team के सभी फ़ीचर", "team"],
          "आपके बिज़नेस के लिए अलग से बने फ़ीचर",
          "CRM के अंदर डायलर, लैपटॉप और फ़ोन पर",
          "आपके साथ प्लान बनाने के लिए एक एक्सपर्ट",
        ],
      ],
      [
        "हम आपके लिए क्या बना सकते हैं",
        "bolt",
        "violet",
        [
          "कॉल रिकॉर्डिंग और हिंदी व अंग्रेज़ी में AI कॉल सारांश",
          "हर लीड को आपकी कंपनी का नंबर दिखे",
          "99acres, MagicBricks और Housing से सीधा कनेक्शन",
          "WhatsApp, Instagram और दूसरे ऑटोमेशन",
          "आपके दूसरे सॉफ़्टवेयर से कनेक्शन",
        ],
      ],
    ],
  },
};
