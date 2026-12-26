import { useState } from "react";
import {
  plans,
  automationFrom,
  websiteFrom,
  adsFrom,
  money,
  teamBill,
} from "../pricing.mjs";
import { APP_URL, signupUrl } from "../config";
import { planTone } from "../content/features.mjs";
import Features, { Glyph } from "./Features";

const names = ["Calling", "Team", "Premium"];
const ids = ["calling", "team", "business"];

// Use each industry's own vocabulary for the lead handoff.
const assignment = {
  "real-estate": ["Assign buyers to agents", "खरीदारों को एजेंट सौंपें"],
  saas: ["Assign demo requests to reps", "डेमो की ज़िम्मेदारी बाँटें"],
  education: ["Assign enquiries to advisers", "पूछताछ काउंसलर को सौंपें"],
  insurance: ["Assign renewals to agents", "रिन्यूअल एजेंट को सौंपें"],
  "loans-finance": ["Assign borrowers to advisers", "लोन की पूछताछ टीम में बाँटें"],
  agency: ["Assign briefs to account leads", "क्लाइंट ब्रीफ़ टीम में बाँटें"],
  healthcare: ["Assign booking calls to staff", "बुकिंग कॉल स्टाफ़ को सौंपें"],
  doctors: ["Assign callbacks to reception", "कॉल बैक रिसेप्शन को सौंपें"],
  dermatologists: ["Assign consultation requests", "परामर्श की कॉल टीम में बाँटें"],
  "social-media-agency": [
    "Assign campaign enquiries",
    "कैंपेन की पूछताछ टीम में बाँटें",
  ],
  "tech-services": ["Assign project enquiries", "प्रोजेक्ट की पूछताछ टीम में बाँटें"],
  fitness: ["Assign trial visits to staff", "ट्रायल विज़िट स्टाफ़ को सौंपें"],
  travel: ["Assign trip requests to agents", "यात्रा की पूछताछ एजेंट को सौंपें"],
  automobile: ["Assign test drives to reps", "टेस्ट ड्राइव टीम में बाँटें"],
  interiors: ["Assign briefs to designers", "ब्रीफ़ डिज़ाइनर को सौंपें"],
  recruitment: ["Assign candidates to recruiters", "उम्मीदवार रिक्रूटर को सौंपें"],
  solar: ["Assign site surveys to reps", "साइट सर्वे टीम को सौंपें"],
  dentists: ["Assign recall calls to staff", "मरीज़ों की कॉल स्टाफ़ को सौंपें"],
  orthopedists: ["Assign callbacks to reception", "कॉल बैक रिसेप्शन को सौंपें"],
  nephrologists: ["Assign slot requests to staff", "स्लॉट की माँग स्टाफ़ को सौंपें"],
  hospitals: ["Assign enquiries to coordinators", "पूछताछ कोऑर्डिनेटर को सौंपें"],
  physiotherapy: ["Assign visits to therapists", "विज़िट थेरेपिस्ट को सौंपें"],
  schools: ["Assign parents to counsellors", "पूछताछ काउंसलर को सौंपें"],
  coaching: ["Assign students to counsellors", "छात्र काउंसलर को सौंपें"],
  lawyers: ["Assign callbacks to your office", "कॉल बैक ऑफ़िस को सौंपें"],
  accountants: ["Assign clients to your juniors", "क्लाइंट जूनियर को सौंपें"],
  salons: ["Assign customers to staff", "ग्राहक स्टाफ़ को सौंपें"],
  events: ["Assign event dates to planners", "इवेंट प्लानर को सौंपें"],
  manufacturing: ["Assign buyers to salespeople", "खरीदार सेल्स टीम को सौंपें"],
  other: ["Assign leads to callers", "लीड कॉलर को सौंपें"],
};

function Gem({ level }) {
  return (
    <span className="plan-gem" aria-hidden="true">
      {Array.from({ length: level }, (_, i) => (
        <span key={i} style={{ "--level": i }} />
      ))}
    </span>
  );
}

function TeamTotal({ users, setUsers, hi, yearly }) {
  const t = (en, hn) => (hi ? hn : en);
  const [draft, setDraft] = useState(null);
  const { total, saving } = teamBill(users, yearly ? "year" : "month");
  const change = (n) => {
    setDraft(null);
    setUsers(Math.min(plans.maxUsers, Math.max(plans.minUsers, n)));
  };
  const priceLabel = t("Team users", "टीम में यूज़र");
  return (
    <div className="team-estimate">
      <div className="team-calc">
        <div className="seat-stepper" role="group" aria-label={priceLabel}>
          <button
            type="button"
            disabled={users === plans.minUsers}
            aria-label={t("Remove one user", "एक यूज़र घटाएँ")}
            onClick={() => change(users - 1)}
          >
            −
          </button>
          <input
            aria-label={priceLabel}
            type="number"
            inputMode="numeric"
            min={plans.minUsers}
            max={plans.maxUsers}
            value={draft ?? users}
            onChange={(e) => {
              const raw = e.target.value;
              setDraft(raw);
              const n = Number(raw);
              if (
                Number.isInteger(n) &&
                n >= plans.minUsers &&
                n <= plans.maxUsers
              )
                setUsers(n);
            }}
            onFocus={(e) => e.currentTarget.select()}
            onBlur={() =>
              change(
                draft !== null && draft !== ""
                  ? Math.round(Number(draft))
                  : users,
              )
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
          />
          <button
            type="button"
            disabled={users === plans.maxUsers}
            aria-label={t("Add one user", "एक यूज़र जोड़ें")}
            onClick={() => change(users + 1)}
          >
            +
          </button>
        </div>
        <output className="total-line" aria-live="polite" aria-atomic="true">
          <b>{money(total)}</b>
          <span>
            {yearly
              ? t(
                  "per year for " + users + " users",
                  users + " यूज़र का सालाना कुल",
                )
              : t(
                  "every 28 days for " + users + " users",
                  users + " यूज़र का 28 दिन का कुल",
                )}
          </span>
        </output>
      </div>
      <div className="saving" aria-live="polite">
        {saving
          ? t(
              plans.percentOff + "% off applied · Save " + money(saving),
              plans.percentOff + "% छूट · " + money(saving) + " की बचत",
            )
          : t(
              plans.percentOff + "% off for " + plans.discountAt + "+ users",
              plans.discountAt +
                " या ज़्यादा यूज़र पर " +
                plans.percentOff +
                "% छूट",
            )}
      </div>
    </div>
  );
}

// In the order of the services below. `solid`: company logos (from simple-icons, CC0).
const SERVICE_ICONS = [
  {
    id: "whatsapp",
    tone: "green",
    solid: true,
    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  },
  {
    id: "instagram",
    tone: "pink",
    d: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01",
  },
  { id: "custom", tone: "violet", d: "M13 2 3 14h9l-1 8 10-12h-9z" },
  {
    id: "website",
    tone: "blue",
    d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z",
  },
  {
    id: "app",
    tone: "orange",
    d: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM11 18h2",
  },
  { id: "software", tone: "teal", d: "M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" },
  {
    id: "meta",
    tone: "blue",
    solid: true,
    d: "M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z",
  },
];
function ServiceIcon({ d, solid, tone }) {
  return (
    <span className={"service-icon t-" + tone + (solid ? " solid" : "")}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={d} />
      </svg>
    </span>
  );
}
// Work our team does for customers. It isn't part of any plan: each job is priced separately.
function Services({ hi }) {
  const t = (en, hn) => (hi ? hn : en);
  const from = (n) => t("From " + money(n), money(n) + " से शुरू");
  const once = t("one-time", "एक बार"),
    monthly = t("per month", "हर महीने"),
    quote = t("Custom quote", "कस्टम कोटेशन");
  const options = [
    [
      t("WhatsApp automation", "WhatsApp ऑटोमेशन"),
      from(automationFrom),
      once,
      t(
        "Welcome messages, follow-ups and reminders that go out by themselves.",
        "स्वागत संदेश, फ़ॉलो-अप और रिमाइंडर अपने आप जाएँ।",
      ),
    ],
    [
      t("Instagram automation", "Instagram ऑटोमेशन"),
      from(automationFrom),
      once,
      t(
        "Automatic replies, with new enquiries sent into your CRM.",
        "अपने आप जवाब, और नई पूछताछ सीधे आपके CRM में।",
      ),
    ],
    [
      t("Any other automation", "कोई और ऑटोमेशन"),
      quote,
      "",
      t(
        "Tell us what you want to happen by itself, and we’ll build it.",
        "जो काम अपने आप होना चाहिए, हमें बताएँ। हम बना देंगे।",
      ),
    ],
    [
      t("Website development", "वेबसाइट डेवलपमेंट"),
      from(websiteFrom),
      once,
      t(
        "A website that works on phones and brings enquiries into your CRM.",
        "फ़ोन पर अच्छी चलने वाली वेबसाइट, जिसकी पूछताछ आपके CRM में आए।",
      ),
    ],
    [
      t("App development", "ऐप डेवलपमेंट"),
      quote,
      "",
      t(
        "A mobile app for your customers or your team.",
        "आपके ग्राहकों या टीम के लिए मोबाइल ऐप।",
      ),
    ],
    [
      t("Software development", "सॉफ़्टवेयर डेवलपमेंट"),
      quote,
      "",
      t(
        "Your own software for the way your business works.",
        "आपके काम के तरीके के हिसाब से आपका अपना सॉफ़्टवेयर।",
      ),
    ],
    [
      t("Meta ads", "Meta विज्ञापन"),
      from(adsFrom),
      monthly,
      t(
        "We run your Facebook and Instagram ads and send the leads into your CRM.",
        "हम आपके Facebook और Instagram विज्ञापन चलाते हैं और लीड आपके CRM में भेजते हैं।",
      ),
    ],
  ];
  return (
    <div className="automation-prices">
      <h3>{t("Built for you by our experts", "हमारे एक्सपर्ट आपके लिए बनाएँगे")}</h3>
      <p>
        {t(
          "Starting prices, paid separately. Not included in any plan or the free trial.",
          "शुरुआती कीमतें, प्लान से अलग। किसी प्लान या फ़्री ट्रायल में शामिल नहीं।",
        )}
      </p>
      <div className="automation-grid">
        {options.map(([name, price, unit, blurb], i) => (
          <div key={name} className="automation-item">
            <h4>
              <ServiceIcon {...SERVICE_ICONS[i]} />
              {name}
            </h4>
            <strong>
              {price}
              {unit && <small> {unit}</small>}
            </strong>
            <p>{blurb}</p>
            <button
              type="button"
              className={"t-" + SERVICE_ICONS[i].tone}
              data-contact=""
              data-subject={name}
              data-expert=""
            >
              {t("Talk to an expert", "एक्सपर्ट से बात करें")}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Pricing({ item, hi }) {
  const t = (en, hn) => (hi ? hn : en);
  const [users, setUsers] = useState(plans.defaultUsers);
  const [yearly, setYearly] = useState(false);
  const [features, setFeatures] = useState(null); // the plan whose window is open
  const Title = item.pricing ? "h1" : "h2";
  const price = yearly ? plans.yearly : plans;
  const delta = money(price.team - price.calling);
  const rates = [money(price.calling), money(price.team), t("Custom", "कस्टम")];
  const badges = [
    "",
    t("Most popular", "सबसे लोकप्रिय"),
    t("Made for you", "आपके लिए बना"),
  ];
  const benefitLabels = t(
    [
      "For one caller",
      "Everything in Calling, plus",
      "Everything in Team, plus we build",
    ],
    [
      "एक कॉलर के लिए",
      "Calling के सभी फ़ीचर, साथ में",
      "Team के सभी फ़ीचर, साथ में हम बनाएँगे",
    ],
  );
  const additions = [
    [
      t("Tap to call with your own SIM", "अपने सिम से एक टैप में कॉल"),
      t("Import leads from Excel or CSV", "Excel या CSV से लीड जोड़ें"),
      t("Keep notes and call history per lead", "कॉल हिस्ट्री और नोट्स रखें"),
      t("Schedule callbacks with TAG AI", "TAG AI से कॉल रिमाइंडर पाएँ"),
    ],
    [
      (assignment[item.key] || assignment.other)[hi ? 1 : 0],
      t("Share new leads in rotation", "नई लीड बारी-बारी से अपने आप बाँटें"),
      t("Review calls by agent and lead", "एक डैशबोर्ड पर टीम की कॉल देखें"),
      t("Ask TAG AI who missed a follow-up", "TAG AI से छूटे फ़ॉलो-अप पूछें"),
    ],
    [
      t("In-app dialler with company caller ID", "कंपनी नंबर के साथ इन-ऐप डायलर"),
      t(
        "AI call summaries in Hindi and English",
        "हिंदी और अंग्रेज़ी में AI कॉल सारांश",
      ),
      t(
        "Additional features made for your business",
        "आपके बिज़नेस के लिए अलग से बने फ़ीचर",
      ),
      item.key === "real-estate"
        ? t("Connect property portals to TAG CRM", "प्रॉपर्टी पोर्टल जोड़ें")
        : t("Custom integrations for your team", "टीम के लिए कस्टम इंटीग्रेशन"),
    ],
  ];
  const trial = t("Start free trial", "फ़्री ट्रायल शुरू करें");
  const actions = APP_URL
    ? [trial, trial, t("Schedule an appointment", "अपॉइंटमेंट लें")]
    : t(
        ["Choose Calling", "Choose Team", "Schedule an appointment"],
        ["Calling चुनें", "Team चुनें", "अपॉइंटमेंट लें"],
      );
  return (
    <>
      <section
        className="pricing-layout shell"
        id="pricing"
        aria-labelledby="price-heading"
      >
        <div className="price-intro">
          <div className="sector-name">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d={item.icon} />
            </svg>
            {item.heading}
          </div>
          <Title id="price-heading" tabIndex={-1}>
            {hi ? (
              <>
                प्लान और <i>कीमतें</i>
              </>
            ) : (
              <>
                Plans &amp; <i>pricing</i>
              </>
            )}
          </Title>
          <p className="trial-line">
            {t(
              plans.trialDays +
                " days free with every Team feature. " +
                (plans.autopay
                  ? "Set up auto-pay, pay nothing today. Cancel anytime. We’ll remind you before the trial ends."
                  : "No card needed."),
              "Team के सभी फ़ीचर " +
                plans.trialDays +
                " दिन मुफ़्त। " +
                (plans.autopay
                  ? "ऑटो-पे सेट करें, आज कुछ नहीं देना है। कभी भी कैंसल करें। ट्रायल ख़त्म होने से पहले हम याद दिलाएँगे।"
                  : "कार्ड की ज़रूरत नहीं।"),
            )}
          </p>
          <div
            className="billing-period"
            role="group"
            aria-label={t("Billing period", "भुगतान की अवधि")}
          >
            <button
              type="button"
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
            >
              {t("28 days", "28 दिन")}
            </button>
            <button
              type="button"
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
            >
              {t("Yearly · save up to 20%", "सालाना · 20% तक बचत")}
            </button>
          </div>
        </div>
        <div className="plan-board">
          <div className="plan-grid">
            {names.map((name, i) => (
              <article
                key={name}
                id={"plan-" + ids[i]}
                className={"plan-card " + ids[i]}
                data-active="true"
                aria-labelledby={"plan-title-" + i}
              >
                <div className="plan-top">
                  <Gem level={i + 1} />
                  <h2 id={"plan-title-" + i}>{name}</h2>
                  {badges[i] && <span className="plan-flag">{badges[i]}</span>}
                </div>
                <div className="plan-rate">
                  <strong>{rates[i]}</strong>
                  {i !== 2 && (
                    <span>
                      {i === 0
                        ? yearly
                          ? t("/ month", "/ माह")
                          : t("/ 28 days", "/ 28 दिन")
                        : yearly
                          ? t("/ user / month", "/ यूज़र / माह")
                          : t("/ user / 28 days", "/ यूज़र / 28 दिन")}
                    </span>
                  )}
                </div>
                <p className="plan-context">
                  {
                    [
                      t(
                        yearly
                          ? money(plans.yearly.calling * 12) +
                              " a year, paid once"
                          : "One caller · Personal call queue",
                        yearly
                          ? "साल का " +
                              money(plans.yearly.calling * 12) +
                              ", एक बार में"
                          : "आपकी अपनी कॉल सूची",
                      ),
                      t(
                        delta + " more per user than Calling",
                        "Calling से " + delta + " ज़्यादा प्रति यूज़र",
                      ),
                      t(
                        "What you need, we will create",
                        "जो आपको चाहिए, हम बनाएँगे",
                      ),
                    ][i]
                  }
                </p>
                <h3 className="included">{benefitLabels[i]}</h3>
                <ul>
                  {additions[i].map((line) => (
                    <li key={line}>
                      <svg aria-hidden="true" viewBox="0 0 20 20">
                        <path d="M4 10.2 8 14 16 5.8" />
                      </svg>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                {i === 1 && (
                  <TeamTotal
                    users={users}
                    setUsers={setUsers}
                    hi={hi}
                    yearly={yearly}
                  />
                )}
                {APP_URL && i !== 2 ? (
                  <a
                    className={"plan-action t-" + planTone[ids[i]]}
                    data-plan={name}
                    href={signupUrl(item.key, hi)}
                  >
                    {actions[i]}
                  </a>
                ) : (
                  <button
                    type="button"
                    data-contact=""
                    data-plan={name}
                    data-expert={i === 2 ? "" : undefined}
                    data-users={i === 1 ? users : 1}
                    data-period={yearly ? "year" : "month"}
                    className={"plan-action t-" + planTone[ids[i]]}
                  >
                    {actions[i]}
                  </button>
                )}
                <button
                  type="button"
                  className={"plan-all t-" + planTone[ids[i]]}
                  aria-haspopup="dialog"
                  onClick={() => setFeatures(ids[i])}
                >
                  <Glyph name="list" />
                  {t("See all features", "सभी फ़ीचर देखें")}
                </button>
              </article>
            ))}
          </div>
          {features && (
            <Features
              start={features}
              hi={hi}
              prices={{
                calling:
                  rates[0] +
                  (yearly
                    ? t(" / month, paid yearly", " / माह, साल का एक साथ")
                    : t(" / 28 days", " / 28 दिन")),
                team:
                  rates[1] +
                  (yearly
                    ? t(
                        " / user / month, paid yearly",
                        " / यूज़र / माह, साल का एक साथ",
                      )
                    : t(" / user / 28 days", " / यूज़र / 28 दिन")),
                business: t(
                  "Priced for what you need",
                  "कीमत आपकी ज़रूरत के हिसाब से",
                ),
              }}
              onClose={() => setFeatures(null)}
            />
          )}
          <Services hi={hi} />
          <p className="plan-note">
            {t(
              "The price you see is the full price in INR. Plans don’t renew by themselves.",
              "यही पूरी कीमत है (INR), ऊपर से कुछ नहीं। प्लान अपने आप रिन्यू नहीं होता।",
            )}{" "}
            <button type="button" data-contact="">
              {t("Request a quote in your currency", "अपनी मुद्रा में कोटेशन माँगें")}
            </button>
          </p>
        </div>
      </section>
    </>
  );
}
