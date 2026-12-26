import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { features, planTone } from "../content/features.mjs";

const NAMES = { calling: "Calling", team: "Team", business: "Premium" };
const ICONS = {
  star: "M12 3l1.9 5.8L20 10.7l-5.1 3.7L16.8 21 12 17.3 7.2 21l1.9-6.6L4 10.7l6.1-1.9z",
  phone:
    "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
  users:
    "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  card: "M21 4H3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM1 10h22",
  chart: "M3 3v18h18M7 16v-5M12 16V7M17 16v-8",
  share:
    "M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  tag: "M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8zM7 7h.01",
  bolt: "M13 2 3 14h9l-1 8 10-12h-9z",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  check: "M20 6 9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
};
export const Glyph = ({ name }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={ICONS[name]} />
  </svg>
);

// Every feature of a plan in a small window, so the cards stay short; the CRM has the same one (its plan-cards.jsx).
// A laptop shows all groups side by side. A phone shows one group at a time, so there is next to nothing to scroll.
// Closes with the cross, Esc or a tap outside. It hangs on the page itself, away from the rules for #pricing. Styles: "All features" in public/glass.css.
export default function Features({ start, hi, prices, onClose }) {
  const t = (en, hn) => (hi ? hn : en);
  const box = useRef(null);
  const [id, setId] = useState(start);
  const [open, setOpen] = useState(0);
  const groups = features[hi ? "hi" : "en"][id];
  const show = (next) => {
    setId(next);
    setOpen(0);
  };
  useEffect(() => {
    if (!box.current.open) box.current.showModal();
    // The window itself, not the cross, so there is no ring round it.
    box.current.firstChild.focus({ preventScroll: true });
  }, []);
  return createPortal(
    <dialog
      ref={box}
      className="feat"
      aria-labelledby="featTitle"
      onClose={onClose}
      onClick={(e) => e.target === box.current && box.current.close()}
    >
      <div className="feat-box" tabIndex={-1}>
        <button
          type="button"
          className="feat-close t-red"
          aria-label={t("Close", "बंद करें")}
          onClick={() => box.current.close()}
        >
          <Glyph name="x" />
        </button>
        <div className="feat-head">
          <h2 id="featTitle">{t("All features", "सभी फ़ीचर")}</h2>
          <div
            className="feat-plans"
            role="group"
            aria-label={t("Plan", "प्लान")}
          >
            {Object.keys(NAMES).map((p) => (
              <button
                key={p}
                type="button"
                className={"t-" + planTone[p] + (p === id ? " full" : "")}
                aria-pressed={p === id}
                onClick={() => show(p)}
              >
                {NAMES[p]}
              </button>
            ))}
          </div>
          <p>
            <b>{NAMES[id]}</b> · {prices[id]}
          </p>
        </div>
        <div
          className="feat-tabs"
          role="group"
          aria-label={t("Kind of feature", "फ़ीचर का प्रकार")}
        >
          {groups.map(([title, icon, tone], i) => (
            <button
              key={title}
              type="button"
              className={"t-" + tone + (i === open ? " full" : "")}
              aria-pressed={i === open}
              onClick={() => setOpen(i)}
            >
              <Glyph name={icon} />
              {i ? title : t("Main", "मुख्य")}
            </button>
          ))}
        </div>
        <div
          className="feat-groups"
          key={id}
          style={{ "--cols": Math.min(3, groups.length) }}
        >
          {groups.map(([title, icon, tone, lines], i) => (
            <section
              key={title}
              className={"feat-group t-" + tone + (i === open ? " open" : "")}
            >
              <h3>
                <span className="feat-orb">
                  <Glyph name={icon} />
                </span>
                {title}
              </h3>
              <ul>
                {lines.map((line) => (
                  <li key={line}>
                    <Glyph name="check" />
                    {Array.isArray(line) ? (
                      <button
                        type="button"
                        className="feat-link"
                        onClick={() => show(line[1])}
                      >
                        {line[0]}
                      </button>
                    ) : (
                      <span>{line}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
