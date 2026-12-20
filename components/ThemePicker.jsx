import { useState, useEffect } from "react";
import { THEMES } from "../config";

// Preview controls exist only on links from /colours. Keep the selected ramp
// on language changes, landing pages and Back without writing a cookie.
export default function ThemePicker({ hi }) {
  const [current, setCurrent] = useState(null);
  useEffect(() => {
    const sync = () => {
      const id = document.documentElement.dataset.theme;
      setCurrent(id);
      if (!id) return;
      for (const el of document.querySelectorAll(
        'a[href^="/"]:not([data-app],[data-blend]),[data-url]',
      )) {
        const attribute = el.hasAttribute("data-url") ? "data-url" : "href";
        const url = new URL(el.getAttribute(attribute), location.origin);
        if (url.origin !== location.origin || url.pathname === "/colours")
          continue;
        url.searchParams.set("theme", id);
        el.setAttribute(attribute, url.pathname + url.search + url.hash);
      }
    };
    sync();
    window.addEventListener("pageshow", sync);
    window.addEventListener("themechange", sync);
    return () => {
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("themechange", sync);
    };
  }, []);
  function select(id) {
    if (id === current) return;
    const update = () => {
      const url = new URL(location.href);
      url.searchParams.set("theme", id);
      history.replaceState(history.state, "", url);
      window.setTagTheme(id);
    };
    if (
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      document.startViewTransition(update);
    else update();
  }
  return (
    <section
      className="theme-picker"
      role="group"
      aria-label={hi ? "रंग चुनें" : "Preview a palette"}
    >
      {THEMES.map((theme) => (
        <button
          type="button"
          key={theme.id}
          data-colour={theme.id}
          aria-pressed={theme.id === current}
          onClick={() => select(theme.id)}
          title={hi ? theme.hi : theme.en}
          aria-label={hi ? theme.hi : theme.en}
        >
          <span
            style={{
              background:
                "linear-gradient(150deg," +
                theme.shades[4] +
                "," +
                theme.shades[3] +
                " 55%," +
                theme.shades[1] +
                ")",
            }}
          />
          <b>{hi ? theme.hi : theme.en}</b>
        </button>
      ))}
      <a
        data-blend=""
        href={current ? location.pathname + location.hash : "/"}
        title={hi ? "मिश्रित रंग देखें" : "Return to blended colours"}
        aria-label={hi ? "मिश्रित रंग देखें" : "Return to blended colours"}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </a>
    </section>
  );
}
