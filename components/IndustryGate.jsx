import { useEffect, useRef, useState } from "react";
import Brand from "./Brand";
import { LegalLinks } from "./Industry";
import ThemePicker from "./ThemePicker";
import en from "../content/en-industries.json";
import hn from "../content/hi-industries.json";

const aliases = {
  "real-estate":
    "property properties realtor broker builder realty प्रॉपर्टी बिल्डर",
  education: "college university admissions study abroad कॉलेज",
  healthcare: "medical nursing home polyclinic क्लिनिक",
  dentists: "dental orthodontist teeth दाँत डेंटल",
  orthopedists: "orthopaedic orthopedic bone joint knee spine ortho हड्डी",
  nephrologists:
    "nephrology nephrologist kidney dialysis urology किडनी डायलिसिस",
  hospitals: "hospital nursing home multispeciality अस्पताल",
  physiotherapy: "physio rehab फ़िज़ियो",
  schools: "school playschool preschool cbse icse स्कूल",
  coaching:
    "coaching tuition classes jee neet upsc ielts institute training कोचिंग ट्यूशन",
  lawyers: "lawyer advocate law firm legal attorney वकील",
  accountants: "ca chartered accountant gst tax bookkeeping अकाउंटेंट",
  salons: "beauty parlour parlor spa hair makeup ब्यूटी पार्लर",
  events: "wedding event planner caterer decorator banquet photographer शादी",
  manufacturing:
    "factory supplier distributor wholesaler exporter dealer indiamart फ़ैक्ट्री",
  other: "small business shop telecalling startup consultant छोटा बिज़नेस",
  doctors: "physician medical डॉक्टर",
  dermatologists: "dermatology skin त्वचा स्किन",
  automobile: "car dealership dealer वाहन कार",
  recruitment: "hiring staffing jobs भर्ती",
  interiors: "furniture decorator furniture design फर्नीचर",
  solar: "solar panels photovoltaic सोलर",
};
function normalize(value) {
  return value.toLowerCase().replace(/[\s&-]+/g, "");
}

function Glyph({ d, ...attrs }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...attrs}>
      <path d={d} />
    </svg>
  );
}

// Every business keeps its own colour, in the list and once it is chosen (the classes t-… in public/glass.css).
const TONES = ["blue", "green", "violet", "pink", "red", "orange", "teal"];
const toneOf = ({ key }) =>
  TONES[en.findIndex((i) => i.key === key) % TONES.length];

function Jewel({ industry }) {
  return (
    <span
      className={"jewel" + (industry ? " t-" + toneOf(industry) : "")}
      aria-hidden="true"
    >
      {industry ? (
        <Glyph d={industry.icon} />
      ) : (
        <span className="jewel-grid">
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
    </span>
  );
}

export default function IndustryGate({
  hi,
  suggested,
  onEnter,
  returning,
  paused,
  onMotion,
}) {
  const t = (a, b) => (hi ? b : a);
  const choices = hi ? hn : en;
  const [picked, setPicked] = useState(null);
  const [query, setQuery] = useState("");

  const [open, setOpen] = useState(false);

  const [cursor, setCursor] = useState(0);
  const panel = useRef(null),
    trigger = useRef(null),
    surface = useRef(null),
    search = useRef(null);
  const term = normalize(query);
  const found = choices.filter((i) =>
    [i.name, i.english, i.key, i.path, aliases[i.key] || ""].some((s) =>
      normalize(s).includes(term),
    ),
  );
  const other = choices.find((item) => item.key === "other");
  // A deep link puts its industry first. Confirmation is still required.
  if (suggested)
    found.sort(
      (a, b) => Number(b.key === suggested) - Number(a.key === suggested),
    );
  const label = t("Select your industry", "अपना क्षेत्र चुनें");
  function browse(previous = picked) {
    setQuery("");
    setOpen(true);
    const ordered = suggested
      ? [...choices].sort(
          (a, b) => Number(b.key === suggested) - Number(a.key === suggested),
        )
      : choices;
    setCursor(
      Math.max(
        0,
        ordered.findIndex((i) => i.key === previous?.key),
      ),
    );
    if (!panel.current.open) panel.current.showModal();
    if (matchMedia("(pointer:fine)").matches)
      search.current.focus({ preventScroll: true });
  }
  function dismiss() {
    panel.current.close();
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }
  function choose(choice) {
    if (!choice) return;
    setPicked(choice);
    dismiss();
  }
  useEffect(() => {
    const restore = () => {
      setPicked(null);
      browse(null);
    };
    // Reopen after the return journey, once the sphere is back in the centre.
    if (
      !returning &&
      (location.hash === "#industryGate" ||
        performance.getEntriesByType("navigation")[0]?.type === "back_forward")
    )
      restore();
    window.addEventListener("show-industries", restore);
    return () => window.removeEventListener("show-industries", restore);
  }, []);
  useEffect(() => {
    if (open)
      document
        .getElementById("choice-" + found[cursor]?.key)
        ?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [cursor, open, query]);
  function keys(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      dismiss();
      return;
    }
    if (e.key === "Enter" && e.target === search.current) {
      e.preventDefault();
      choose(found[cursor]);
      return;
    }
    if (!found.length) return;
    if (
      [
        "ArrowDown",
        "ArrowUp",
        "ArrowRight",
        "ArrowLeft",
        "Home",
        "End",
      ].includes(e.key)
    ) {
      if (
        e.target === search.current &&
        ["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)
      )
        return;
      const cols = getComputedStyle(
        document.getElementById("entryList"),
      ).gridTemplateColumns.split(" ").length;
      const move = {
        ArrowDown: cols,
        ArrowUp: -cols,
        ArrowRight: 1,
        ArrowLeft: -1,
        Home: -found.length,
        End: found.length,
      }[e.key];
      e.preventDefault();
      const next =
        e.target === search.current && e.key === "ArrowDown"
          ? 0
          : Math.max(0, Math.min(found.length - 1, cursor + move));
      setCursor(next);
      document
        .getElementById("choice-" + found[next].key)
        ?.focus({ preventScroll: true });
    } else if (
      e.key.length === 1 &&
      e.key !== " " &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      e.target !== search.current
    ) {
      e.preventDefault();
      search.current.focus();
      setQuery(e.key);
      setCursor(0);
    }
  }
  function tilt(e) {
    if (paused || open || e.pointerType !== "mouse") return;
    const rect = surface.current.getBoundingClientRect();
    const x = Math.max(
      -1,
      Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1),
    );
    const y = Math.max(
      -1,
      Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1),
    );
    surface.current.style.setProperty("--turn", (x * 6).toFixed(2) + "deg");
    surface.current.style.setProperty("--lift", (2 - y * 6).toFixed(2) + "deg");
    surface.current.style.setProperty(
      "--gleam",
      (50 + 45 * x).toFixed(1) + "%",
    );
  }
  function resetTilt() {
    for (const key of ["--turn", "--lift", "--gleam"])
      surface.current.style.removeProperty(key);
  }
  return (
    <div className="gate-content" data-picked={!!picked} data-paused={paused}>
      <div className="entry-sky" aria-hidden="true">
        <div className="entry-orbit" />
        <div className="entry-orbit second" />
        <div className="entry-shadow" />
      </div>
      <div className="entry-head">
        <Brand placement="entry" />
        <ThemePicker hi={hi} />
        <div>
          <a
            className="entry-lang"
            aria-label={t("हिन्दी", "English")}
            href={t("/hi/", "/")}
            lang={t("hi", "en")}
          >
            <Glyph d="M3 12A9 9 0 1 1 21 12A9 9 0 1 1 3 12M3 12H21M12 3Q3 12 12 21Q21 12 12 3" />
            <span>{t("हिन्दी", "English")}</span>
            <span className="entry-short" aria-hidden="true">
              {t("हिन्दी", "EN")}
            </span>
          </a>
          <button
            type="button"
            id="entryMotion"
            aria-label={
              paused
                ? t("Resume motion", "एनीमेशन चलाएँ")
                : t("Pause motion", "एनीमेशन रोकें")
            }
            onClick={() => {
              resetTilt();
              onMotion(!paused);
            }}
          >
            <Glyph d={paused ? "M8 5V19L19 12Z" : "M9 6V18M15 6V18"} />
          </button>
        </div>
      </div>
      <div className="entry-centre">
        <div className="entry-group">
          <h1 id="entryQuestion">
            {t(
              <>
                Which <em>industry</em>
                <br /> are you in?
              </>,
              <>
                आप किस <em>क्षेत्र</em> में
                <br /> काम करते हैं?
              </>,
            )}
          </h1>
          <p id="entryHelp" aria-live="polite" key={picked?.key || "default"}>
            {picked?.preview ||
              t(
                "Missed calls and forgotten follow-ups cost you customers. See how a CRM stops it.",
                "छूटी कॉल और भूले फ़ॉलो-अप से ग्राहक जाते हैं। देखें CRM इसे कैसे रोकता है।",
              )}
          </p>
          <div
            className="entry-actions"
            ref={surface}
            onPointerMove={tilt}
            onPointerLeave={resetTilt}
          >
            <div className="crystal">
              <button
                type="button"
                id="entrySelect"
                ref={trigger}

                aria-haspopup="dialog"
                aria-controls="industryMenu"
                aria-expanded={open}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    browse();
                  }
                }}
                onClick={() => browse()}
              >
                <Jewel key={picked?.key || "tiles"} industry={picked} />
                <span className="entry-value">
                  {picked && <small>{t("Your industry", "आपका क्षेत्र")}</small>}
                  <strong>{picked?.name || label}</strong>
                </span>
                <span className="chevron">
                  <Glyph d="M5 9L12 16L19 9" />
                </span>
              </button>
              <button
                type="button"
                id="entryGo"
                // Nothing chosen yet: it opens the list, so it is never a dead button.
                onClick={() => (picked ? onEnter(picked) : browse())}
              >
                <span>{t("Continue", "आगे बढ़ें")}</span>
                <Glyph d="M3 12H21M14 5L21 12L14 19" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <LegalLinks hi={hi} className="entry-links" />
      <dialog
        id="industryMenu"
        aria-labelledby="chooseTitle"
        ref={panel}
        onKeyDown={keys}
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
        onClick={(e) => {
          if (e.target === panel.current) dismiss();
        }}
      >
        <div className="menu-surface">
          <div className="menu-bar">
            <h2 id="chooseTitle">{label}</h2>
            <button
              type="button"
              className="menu-close"
              aria-label={t("Back", "वापस")}
              onClick={dismiss}
            >
              <Glyph d="M6 6L18 18M6 18L18 6" />
            </button>
          </div>
          <label className="industry-search">
            <Glyph d="M17.5 10.5a7 7 0 1 1-14 0a7 7 0 1 1 14 0M16 16L21 21" />
            <input
              type="search"
              ref={search}
              autoComplete="off"
              aria-label={t("Search industries", "क्षेत्र खोजें")}
              placeholder={t("Search industries", "क्षेत्र खोजें")}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
              }}
            />
          </label>
          <div id="entryList" role="group" aria-labelledby="chooseTitle">
            {found.map((item, i) => (
              <button
                key={item.key}
                type="button"
                id={"choice-" + item.key}
                data-url={item.path}
                aria-pressed={picked?.key === item.key}
                onFocus={() => setCursor(i)}
                onClick={() => choose(item)}
              >
                <Jewel industry={item} />
                <span>{item.name}</span>
                {picked?.key === item.key && (
                  <Glyph className="tick" d="M4 12l5 5L20 6" />
                )}
              </button>
            ))}
            {!found.length && (
              <div className="no-match">
                <p role="status">
                  {t(
                    "No matching industry. Try another name or choose a general sales team.",
                    "कोई नतीजा नहीं। दूसरा नाम खोजें या अन्य सेल्स टीमें चुनें।",
                  )}
                </p>
                <button type="button" onClick={() => choose(other)}>
                  <Jewel industry={other} />
                  {other.name}
                </button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
