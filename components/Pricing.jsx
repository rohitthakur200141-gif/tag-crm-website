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
        {options.map(([name, price, unit, blurb]) => (
          <div key={name} className="automation-item">
            <h4>{name}</h4>
            <strong>
              {price}
              {unit && <small> {unit}</small>}
            </strong>
            <p>{blurb}</p>
            <button
              type="button"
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
    ["एक कॉलर के लिए", "Calling के सभी फ़ीचर, साथ में", "Team के सभी फ़ीचर, साथ में हम बनाएँगे"],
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
                    className="plan-action"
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
                    className="plan-action"
                  >
                    {actions[i]}
                  </button>
                )}
              </article>
            ))}
          </div>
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
