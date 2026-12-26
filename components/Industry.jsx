import Workflow from "./Workflow";
import Brand from "./Brand";
import Footer from "./Footer";
import Why, { Related } from "./Why";
import { Trust, Screens, Customers } from "./Proof";
import { isHealth, guidePath } from "../content/groups.mjs";
import Listen from "./Listen";
import ThemePicker from "./ThemePicker";
import { SUPPORT, APP_URL, LEAD_URL, signupUrl, loginUrl } from "../config";
import Pricing from "./Pricing";
// Requests go to our own CRM: a lead source if one is set, else its appointment address, which emails us.
const REQUEST_URL = LEAD_URL || (APP_URL && APP_URL + "/api/expert");
function Icon({ d = "M4 12H20M13 5L20 12L13 19" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

function Back({ hi }) {
  const t = (en, hn) => (hi ? hn : en);
  return (
    <a
      className="back"
      aria-label={t("Back to industries", "क्षेत्र बदलें")}
      href={t("/", "/hi/") + "#industryGate"}
    >
      <Icon />
      <span>{t("Back to industries", "क्षेत्र बदलें")}</span>
      <span className="short-back">{t("Back", "वापस")}</span>
    </a>
  );
}
export function IndustryHeader({ item, hi }) {
  const t = (en, hn) => (hi ? hn : en);
  const opposite = hi ? item.path.slice(3) : "/hi" + item.path;

  return (
    <header>
      <div className="shell bar">
        <Brand placement="industry" href={t("/", "/hi/") + "#industryGate"} />
        <ThemePicker hi={hi} />
        <div className="utility">
          {!item.pricing && (
            <a className="plans-link" href="#pricing">
              {t("Pricing", "कीमतें")}
            </a>
          )}
          {APP_URL && (
            <a className="plans-link sign-in" href={loginUrl(hi)}>
              {t("Sign in", "साइन इन")}
            </a>
          )}
          <a className="language" href={opposite} lang={t("hi", "en")}>
            {t("हिन्दी", "English")}
          </a>
          {item.pricing ? (
            <a
              className="back overview-link"
              aria-label={t(
                "Back to " + item.heading,
                item.heading + " पर वापस जाएँ",
              )}
              href={item.overview}
              data-overview=""
            >
              <Icon />
              <span>{t("Back to overview", "विवरण देखें")}</span>
              <span className="short-back">{t("Back", "वापस")}</span>
            </a>
          ) : (
            <Back hi={hi} />
          )}
        </div>
      </div>
    </header>
  );
}
export default function Industry({ item, hi }) {
  const t = (en, hn) => (hi ? hn : en);
  const label = t("Request a demo", "डेमो माँगें");
  const cta = (
    <button className="gold" type="button" data-contact="">
      {label} <Icon />
    </button>
  );
  const steps = t(
    ["New enquiry", "Call notes", "Next action"],
    ["नई पूछताछ", "कॉल के नोट्स", "अगला कदम"],
  );

  return (
    <>
      {" "}
      <section className="hero" data-signal="sphere">
        <div className="beam" />
        <div className="shell scene">
          <div className="headline">
            <h1 tabIndex="-1">
              <span className="sector-name">
                <Icon d={item.icon} />
                {item.heading}
              </span>
              {item.opening} <i>{item.emphasis}</i>
            </h1>
            <p>{item.summary}</p>
            <div className="actions">
              {APP_URL ? (
                <a className="gold" href={signupUrl(item.key, hi)}>
                  {t("Start free trial", "फ़्री ट्रायल शुरू करें")} <Icon />
                </a>
              ) : (
                cta
              )}
              <a href="#why">
                {t("Why you need it", "यह क्यों चाहिए")}{" "}
                <Icon d="M12 3V21M5 14L12 21L19 14" />
              </a>
              <Listen item={item} hi={hi} />
            </div>
          </div>
          <div className="showcase" id="demo" data-signal="cube">
            <div
              className="sample"
              role="group"
              aria-label={t("Interactive example", "उदाहरण")}
            >
              <div className="sample-title">
                <span className="pulse" />
                {t("Example", "उदाहरण")}
                <b>{item.example}</b>
              </div>
              <div aria-live="polite" aria-atomic="true">
                {item.steps.map((note, i) => (
                  <div className="moment" key={i} hidden={i !== 0}>
                    <small>
                      {steps[i]} · 0{i + 1} / 03
                    </small>
                    <p>{note}</p>
                  </div>
                ))}
              </div>
              <div className="controls">
                <span className="progress" aria-hidden="true">
                  <b className="lit" />
                  <b />
                  <b />
                </span>
                <button
                  type="button"
                  id="previous"
                  aria-label={t("Previous step", "पिछला कदम")}
                  disabled
                >
                  <Icon />
                </button>
                <button
                  type="button"
                  id="advance"
                  data-restart={t("Restart", "फिर देखें")}
                >
                  <span>{t("Next step", "अगला कदम")}</span>
                  <Icon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Trust item={item} hi={hi} />
      <Why item={item} hi={hi} />
      <Screens item={item} hi={hi} />
      <section
        className="shell benefits chapter"
        id="benefits"
        data-signal="growth"
      >
        <div className="shape-band" data-shape="2" aria-hidden="true">
          <canvas />
        </div>
        <div className="chapter-copy">
          <div className="label">{item.name} &nbsp; / &nbsp; TAG CRM</div>
          <h2>
            {t(
              <>
                What slips through <i>the cracks?</i>
              </>,
              <>
                कहाँ हो जाती है <i>चूक?</i>
              </>,
            )}
          </h2>
          <div className="problems">
            {item.issues.map(([problem, answer], i) => (
              <article key={problem}>
                <span>0{i + 1}</span>
                <h3>{problem}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Workflow item={item} hi={hi} />
      <Pricing item={item} hi={hi} />
      <Customers item={item} hi={hi} />
      <Related item={item} hi={hi} />
      <section className="shell close chapter" data-signal="phone">
        <div className="shape-band" data-shape="4" aria-hidden="true">
          <canvas />
        </div>
        <div className="chapter-copy">
          <div className="label">{item.heading}</div>
          <h2>
            {t("See your next call in TAG CRM", "TAG CRM में अपनी अगली कॉल देखें")}
          </h2>
          {cta}
        </div>
      </section>
    </>
  );
}
// Policy pages are in English for now. The payment company and visitors look for them on every page.
export function LegalLinks({ hi, className = "legal-links" }) {
  const t = (en, hn) => (hi ? hn : en);
  return (
    // Not a <nav>: style.css turns every nav into the old phone menu.
    <div
      className={className}
      role="navigation"
      aria-label={t("Policies", "नीतियाँ")}
    >
      <a href={guidePath(hi)}>{t("Why a CRM?", "CRM क्यों?")}</a>
      <a href="/privacy">{t("Privacy", "प्राइवेसी")}</a>
      <a href="/terms">{t("Terms", "शर्तें")}</a>
      <a href="/refund">{t("Refunds", "रिफ़ंड")}</a>
      <a href="/contact">{t("Contact", "संपर्क")}</a>
      {APP_URL && <a href={loginUrl(hi)}>{t("Sign in", "साइन इन")}</a>}
    </div>
  );
}
export function IndustryFooter({ item, hi, paused, onMotion }) {
  const t = (en, hn) => (hi ? hn : en);
  const label = t("Request a demo", "डेमो माँगें");
  const health = isHealth(item.key);
  return (
    <>
      {" "}
      <Footer item={item} hi={hi}>
        <button
          id="pause"
          onClick={() => onMotion(!paused)}
          data-stop={t("Pause motion", "एनीमेशन रोकें")}
          data-play={t("Resume motion", "एनीमेशन चलाएँ")}
        >
          {paused
            ? t("Resume motion", "एनीमेशन चलाएँ")
            : t("Pause motion", "एनीमेशन रोकें")}
        </button>
      </Footer>
      <dialog aria-labelledby="subject">
        <form
          id="contact"
          data-sector={item.key}
          data-email={SUPPORT}
          data-lead-url={REQUEST_URL || undefined}
        >
          <div className="row">
            <span className="label">{item.heading}</span>
            <button type="button" id="close" aria-label={t("Close", "बंद करें")}>
              ×
            </button>
          </div>
          <h2 id="subject">{label}</h2>
          <div id="estimate" aria-live="polite" hidden />
          <p>
            {REQUEST_URL
              ? t(
                  "Leave your number and we’ll call you back.",
                  "अपना नंबर दें, हम आपको कॉल करेंगे।",
                )
              : t(
                  "Your email app will open a draft for you to review and send.",
                  "आपके ईमेल ऐप में ड्राफ़्ट खुलेगा। जाँचकर भेजें।",
                )}{" "}
            {health &&
              t(
                "Use business contact details only. Leave out patient information.",
                "केवल अपने काम की संपर्क जानकारी दें। मरीज़ की जानकारी न दें।",
              )}
          </p>
          <label>
            {t("Name", "नाम")}
            <input name="name" autoComplete="name" maxLength="90" required />
          </label>
          <label>
            {t("Mobile number", "मोबाइल नंबर")}
            <input
              type="tel"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              maxLength="20"
              pattern="[+0-9 \(\)\-]{7,20}"
              title={t("Enter a phone number", "फ़ोन नंबर लिखें")}
              required
            />
          </label>
          <label>
            {t("Work email", "ईमेल")}
            <input
              type="email"
              name="email"
              autoComplete="email"
              maxLength="120"
              required
            />
          </label>
          {/* Only for "Schedule an appointment" and our services (bindIndustry.js). */}
          <div id="booking" hidden>
            <label>
              {t("Day", "दिन")}
              <input type="date" name="day" required disabled />
            </label>
            <label>
              {t("Time", "समय")}
              <select name="time" disabled>
                <option value="Morning">{t("Morning", "सुबह")}</option>
                <option value="Afternoon">{t("Afternoon", "दोपहर")}</option>
                <option value="Evening">{t("Evening", "शाम")}</option>
              </select>
            </label>
            <label className="wide">
              {t(
                "What should we build? (optional)",
                "आपको क्या बनवाना है? (वैकल्पिक)",
              )}
              <textarea name="message" rows={3} maxLength={1500} disabled />
            </label>
          </div>
          <label id="sizeField">
            {t("Team size", "टीम में सदस्य")}
            <input
              type="number"
              name="size"
              min="1"
              defaultValue="1"
              required
            />
          </label>
          <label>
            {t(
              "Country and preferred currency (optional)",
              "देश और पसंदीदा मुद्रा (वैकल्पिक)",
            )}
            <input name="region" maxLength="80" />
          </label>
          <label className="consent-line">
            <input type="checkbox" name="consent" required />
            <span>
              {t(
                "I agree that TaskAura Global may contact me about TAG CRM. ",
                "TaskAura Global मुझसे TAG CRM के बारे में संपर्क कर सकता है। ",
              )}
              <a href="/privacy" target="_blank" rel="noopener">
                {t("Privacy policy", "प्राइवेसी पॉलिसी")}
              </a>
            </span>
          </label>
          {/* People never see this; bots fill it in. */}
          <input
            className="extra-field"
            name="_hp"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <p id="formStatus" role="status" aria-live="polite" hidden />
          <button className="gold" id="sendRequest">
            {REQUEST_URL
              ? t("Send request", "अनुरोध भेजें")
              : t("Open email draft", "ईमेल ड्राफ़्ट खोलें")}{" "}
            <Icon />
          </button>
          <a href={"mailto:" + SUPPORT}>{SUPPORT}</a>
        </form>
      </dialog>
    </>
  );
}
