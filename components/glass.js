// The glass answers the mouse and the finger: light under the pointer, a small tilt on cards and a ring of light from where
// a button is pressed. This only sets the numbers; glass.css draws them (--shine, --rx, --ry). It is the same as
// components/glass-light.jsx in the CRM. "Pause motion", and people who asked their device for less movement, switch it off:
// <html data-still> also stops the moving bits in the styles.
const LIT =
  "button, summary, a:is(.back, .entry-lang, .language, .plans-link, .gold, .plan-action, .guide-button, .actions a, .related a, .guide-group a, .foot-social a, .policy-head nav a)";
const TILT =
  ".utility, .trust li, .why-pairs li, .plan-card, .guide-cards > div";

export function bindGlass(paused = false) {
  const root = document.documentElement;
  const less = matchMedia("(prefers-reduced-motion: reduce)");
  const stop = new AbortController();
  const on = { passive: true, signal: stop.signal };
  let lit = null,
    card = null,
    frame = 0;
  const still = () => paused || less.matches;
  const clear = (el) => {
    for (const name of ["--gx", "--gy", "--rx", "--ry"])
      el?.style.removeProperty(name);
  };
  function rest() {
    cancelAnimationFrame(frame);
    clear(lit);
    clear(card);
    lit = card = null;
  }
  function sync() {
    root.toggleAttribute("data-still", still());
    rest();
  }
  function set(el, e, turn) {
    const b = el.getBoundingClientRect(),
      x = e.clientX - b.left,
      y = e.clientY - b.top;
    el.style.setProperty("--gx", x.toFixed(0) + "px");
    el.style.setProperty("--gy", y.toFixed(0) + "px");
    if (!turn) return;
    // A wide card turns less, so its edges move about the same.
    const most = Math.min(5, 900 / b.width);
    const lean = (n) => (n * 2 * most).toFixed(2) + "deg";
    el.style.setProperty("--ry", lean(x / b.width - 0.5));
    el.style.setProperty("--rx", lean(0.5 - y / b.height));
  }
  function move(e) {
    if (e.pointerType !== "mouse") return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const a = still() ? null : (e.target.closest?.(LIT) ?? null),
        b = still() ? null : (e.target.closest?.(TILT) ?? null);
      if (a !== lit) clear(lit);
      if (b !== card) clear(card);
      lit = a;
      card = b;
      if (b) set(b, e, true);
      if (a) set(a, e, false);
    });
  }
  function press(e) {
    const el = e.target.closest?.(LIT);
    if (!el?.animate || el.disabled || still() || e.repeat) return;
    const key = e.type === "keydown";
    if (key && e.key !== "Enter" && e.key !== " ") return;
    const b = el.getBoundingClientRect(),
      x = key ? b.width / 2 : e.clientX - b.left,
      y = key ? b.height / 2 : e.clientY - b.top;
    const far = Math.hypot(Math.max(x, b.width - x), Math.max(y, b.height - y));
    el.style.setProperty("--tap-x", x.toFixed(0) + "px");
    el.style.setProperty("--tap-y", y.toFixed(0) + "px");
    el.animate(
      [
        { "--wave": "0px", "--wave-a": 0.7 },
        { "--wave": (far + 20).toFixed(0) + "px", "--wave-a": 0 },
      ],
      { duration: 640, easing: "cubic-bezier(.2,.6,.3,1)" },
    );
  }
  sync();
  less.addEventListener("change", sync, on);
  document.addEventListener("pointermove", move, on);
  document.addEventListener("pointerdown", press, on);
  document.addEventListener("keydown", press, on);
  root.addEventListener("pointerleave", rest, on);
  return () => {
    stop.abort();
    rest();
    root.removeAttribute("data-still");
  };
}
