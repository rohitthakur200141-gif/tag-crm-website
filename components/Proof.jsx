import { APP_URL, signupUrl } from "../config";
import { plans, money } from "../pricing.mjs";
import { groupOf } from "../content/groups.mjs";
import { reviews, logos, early, screenSet } from "../content/proof.mjs";

const shown = (list, key) =>
  list.filter((x) => !x.only?.length || x.only.includes(key));

// Facts anyone can check on the website or in the free trial.
export function Trust({ item, hi }) {
  const t = (en, hn) => (hi ? hn : en);
  const partners = shown(logos, item.key);
  const facts = [
    [
      plans.trialDays + t(" days free", " दिन मुफ़्त"),
      plans.autopay
        ? t("Pay nothing today. Cancel anytime", "आज कुछ नहीं देना। कभी भी कैंसल करें")
        : t("No card needed", "कार्ड नहीं चाहिए"),
    ],
    [
      t("Your own SIM", "आपका अपना सिम"),
      t("Customers see your number", "ग्राहक को आपका नंबर दिखता है"),
    ],
    [
      t("From ", "") +
        money(plans.yearly.calling) +
        t(" a month", " प्रति माह से"),
      t("Paid yearly. Full price shown", "सालाना भुगतान पर। पूरी कीमत साफ़"),
    ],
    [
      t("Phone and computer", "फ़ोन और कंप्यूटर"),
      t("Opens in the browser", "ब्राउज़र में खुलता है"),
    ],
    [
      t("Bring your Excel", "अपनी Excel लाएँ"),
      t("Your list becomes calls", "सूची से सीधे कॉल"),
    ],
    [
      t("Menus in 10 languages", "10 भाषाओं में मेन्यू"),
      t("Hindi, Marathi, Tamil and more", "हिन्दी, मराठी, तमिल और अन्य"),
    ],
  ];
  return (
    <section
      className="proof trust"
      aria-label={t("Good to know", "जानने की बातें")}
    >
      <ul>
        {facts.map(([big, small]) => (
          <li key={big}>
            <b>{big}</b>
            <span>{small}</span>
          </li>
        ))}
      </ul>
      {partners.length > 0 && (
        <div className="logos">
          <h2>
            {t("Businesses using TAG CRM", "TAG CRM इस्तेमाल करने वाले बिज़नेस")}
          </h2>
          <div>
            {partners.map((l) => (
              <img key={l.name} src={l.file} alt={l.name} loading="lazy" />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

// Real screens of the CRM, filled with invented customers.
export function Screens({ item, hi }) {
  const t = (en, hn) => (hi ? hn : en);
  const set = screenSet(groupOf(item.key)[0]) + (hi ? "-hi" : "-en");
  const screens = [
    [
      "today",
      t("Today’s plan", "आज की योजना"),
      t(
        "See who to call first and which calls you missed.",
        "पहले किसे कॉल करना है और कौन सी कॉल छूटी, सब सामने।",
      ),
    ],
    [
      "list",
      t("Your call list", "आपकी कॉल सूची"),
      t(
        "Every enquiry in one place, with its next step.",
        "हर पूछताछ एक जगह, अगले कदम के साथ।",
      ),
    ],
    [
      "customer",
      t("One tap to call", "एक टैप में कॉल"),
      t(
        "Call or message, then save what was said.",
        "कॉल या मैसेज करें, फिर बात सेव करें।",
      ),
    ],
  ];
  return (
    <section className="proof screens" aria-labelledby="screens-title">
      <h2 id="screens-title">
        {t(
          <>
            See it <i>working</i>
          </>,
          <>
            इसे <i>चलते हुए देखें</i>
          </>,
        )}
      </h2>
      <p>
        {t(
          "These are real TAG CRM screens. The customers in them are examples.",
          "ये TAG CRM की असली स्क्रीन हैं। इनमें दिखाए ग्राहक उदाहरण हैं।",
        )}
      </p>
      <div
        className="screen-row"
        tabIndex="0"
        role="group"
        aria-label={t("TAG CRM screens", "TAG CRM की स्क्रीन")}
      >
        {screens.map(([file, title, text]) => (
          <figure key={file}>
            <img
              src={"/screens/" + file + "-" + set + ".webp?v=3"} // raise the number when the pictures change
              width="640"
              height="1247"
              loading="lazy"
              decoding="async"
              alt={t("TAG CRM on a phone: ", "फ़ोन पर TAG CRM: ") + title}
            />
            <figcaption>
              <b>{title}</b>
              {text}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Customers({ item, hi }) {
  const t = (en, hn) => (hi ? hn : en);
  const said = shown(reviews, item.key);
  return (
    <>
      {said.length > 0 && (
        <section className="proof reviews" aria-labelledby="reviews-title">
          <h2 id="reviews-title">
            {t("What our customers say", "हमारे ग्राहक क्या कहते हैं")}
          </h2>
          <div>
            {said.map((r) => (
              <blockquote key={r.name + r.company}>
                <p>{(hi && r.hi) || r.text}</p>
                <footer>
                  <b>{r.name}</b>
                  {[r.role, r.company, r.city].filter(Boolean).join(", ")}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}
      {early.on && (
        <section className="proof early" aria-labelledby="early-title">
          <div>
            <h2 id="early-title">
              {t(
                <>
                  Join early. <i>We set it up for you.</i>
                </>,
                <>
                  पहले जुड़ें। <i>सेटअप हम करेंगे।</i>
                </>,
              )}
            </h2>
            <p>
              {t(
                "TAG CRM is new, so our first customers get our full attention. Setup help is free.",
                "TAG CRM नया है, इसलिए पहले ग्राहकों पर हमारा पूरा ध्यान रहता है। सेटअप में मदद मुफ़्त है।",
              )}
            </p>
            <ul>
              {early[hi ? "hi" : "en"].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="early-actions">
              {APP_URL && (
                <a className="gold" href={signupUrl(item.key, hi)}>
                  {t("Start free trial", "फ़्री ट्रायल शुरू करें")}
                </a>
              )}
              <button
                type="button"
                className="t-violet"
                data-contact=""
                data-subject={t("Free setup help", "मुफ़्त सेटअप")}
              >
                {t("Ask for free setup", "मुफ़्त सेटअप माँगें")}
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
