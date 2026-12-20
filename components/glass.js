// One delegated listener covers both languages, the picker and every sector.
// Keep the highlight in the button's own coordinate system, even on SVG hits.
const selector =
  "button, summary, a:is(.back,.entry-lang,.language,.plans-link,.gold,.actions a)";
export function bindGlass(paused) {
  const root = document.documentElement;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const events = new AbortController();
  const options = { passive: true, signal: events.signal };
  const ripples = new Map();
  let active,
    frame = 0;
  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!active) return;
    for (const name of ["--gx", "--gy", "--gleam-angle"])
      active.style.removeProperty(name);
    active = null;
  }
  function sync() {
    root.toggleAttribute("data-still-glass", paused || motion.matches);
    clear();
    for (const wave of ripples.values()) wave.cancel();
    ripples.clear();
  }
  sync();
  motion.addEventListener("change", sync, options);
  function control(e) {
    const el = e.target.closest?.(selector);
    if (!el || el.disabled || paused || motion.matches) return;
    return el;
  }
  function reflect(e) {
    const el = control(e);
    if (!el || e.pointerType === "touch") return;
    if (active !== el) clear();
    active = el;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const b = el.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width,
        y = (e.clientY - b.top) / b.height;
      el.style.setProperty("--gx", (100 * x).toFixed(1) + "%");
      el.style.setProperty("--gy", (100 * y).toFixed(1) + "%");
      el.style.setProperty("--gleam-angle", (103 + 24 * x).toFixed(1) + "deg");
    });
  }
  function ripple(e) {
    const el = control(e);
    if (!el || !el.animate || e.repeat) return;
    const rect = el.getBoundingClientRect();
    const key = e.type === "keydown";
    const x = key ? rect.width / 2 : e.clientX - rect.left;
    const y = key ? rect.height / 2 : e.clientY - rect.top;
    const radius = Math.hypot(
      Math.max(x, rect.width - x),
      Math.max(y, rect.height - y),
    );
    el.style.setProperty("--tap-x", x + "px");
    el.style.setProperty("--tap-y", y + "px");
    ripples.get(el)?.cancel();
    const wave = el.animate(
      [
        { "--wave-radius": "0px", "--wave-alpha": "0.6" },
        {
          "--wave-radius": radius * 0.5 + "px",
          "--wave-alpha": "0.32",
          offset: 0.42,
        },
        { "--wave-radius": radius + "px", "--wave-alpha": "0" },
      ],
      { duration: 520, easing: "cubic-bezier(.18,.58,.42,1)" },
    );
    ripples.set(el, wave);
    wave.onfinish = () => {
      if (ripples.get(el) === wave) ripples.delete(el);
    };
  }
  document.addEventListener("pointermove", reflect, options);
  document.addEventListener(
    "pointerout",
    (e) => {
      if (active && !active.contains(e.relatedTarget)) clear();
    },
    options,
  );
  document.addEventListener(
    "pointerdown",
    (e) => {
      if (e.isPrimary && e.button === 0) ripple(e);
    },
    options,
  );
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Enter" || e.key === " ") ripple(e);
    },
    options,
  );
  window.addEventListener("blur", clear, options);
  return () => {
    events.abort();
    sync();
    root.removeAttribute("data-still-glass");
  };
}
