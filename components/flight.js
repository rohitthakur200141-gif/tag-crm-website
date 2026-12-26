// The canvas never leaves the DOM. Only its camera and the UI around it move.
const find = (selector) => document.querySelector(selector);
const ease = "cubic-bezier(.2,.72,.18,1)";
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

function pose(element) {
  const r = element.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width };
}
function place(a, b, base = "") {
  return `translate3d(${a.x - b.x}px,${a.y - b.y}px,0) ${base} scale(${a.size / b.size})`;
}

// One camera move from the current sphere through the zoom to the hero.
// The horizontal glide starts slightly after the push toward the viewer.
function camera(from, to, base, back) {
  const frames = [];
  const peak = back ? Math.max(from.size, to.size * 1.09) : from.size * 1.33;
  const bend = Math.min(innerHeight * 0.062, Math.abs(from.x - to.x) * 0.12);
  const apex = back ? 0.69 : 0.35;
  for (let i = 0; i <= 60; i++) {
    const t = i / 60,
      u = smooth(back ? t : Math.max(0, (t - 0.13) / 0.87));
    const a = t / apex;
    const size =
      t < apex
        ? mix(from.size, peak, smooth(a))
        : mix(peak, to.size, smooth((t - apex) / (1 - apex)));
    const next = {
      x: mix(from.x, to.x, u),
      y: mix(from.y, to.y, u) - bend * Math.sin(Math.PI * u),
      size,
    };
    frames.push({ transform: place(next, to, base) });
  }
  return frames;
}

export function startFlight({ back, paused, commit, finish }) {
  const root = document.documentElement;
  const orb = find(".orb");
  const animated =
    !!orb.animate &&
    !paused &&
    !matchMedia("(prefers-reduced-motion:reduce)").matches;
  let stopped = false;
  let timebase;
  const animations = [];
  function play(element, frames, duration, delay = 0, easing = ease) {
    if (!element) return;
    const animation = element.animate(frames, {
      duration,
      delay,
      easing,
      fill: "both",
    });
    // Align all parts of a phase even on slower compositors.
    if (timebase != null) animation.startTime = timebase;
    animations.push(animation);
    return animation;
  }
  function fade(selector, duration, delay = 0, offset = "translateY(14px)") {
    for (const node of document.querySelectorAll(selector)) {
      play(
        node,
        [
          { opacity: 0, transform: offset },
          { opacity: 1, transform: "none" },
        ],
        duration,
        delay,
      );
    }
  }
  function clear() {
    for (const animation of animations.splice(0)) animation.cancel();
  }
  function cancel() {
    stopped = true;
    clear();
    delete root.dataset.flight;
    for (const key of [
      "--from-surface",
      "--from-height",
      "--from-top",
      "--from-width",
    ])
      root.style.removeProperty(key);
  }
  async function run() {
    if (!animated) {
      commit();
      finish();
      return;
    }
    if (back) {
      // Retain the colour beneath the current scroll position while the
      // selector's cherry gradient returns, even from the sapphire footer.
      root.style.setProperty(
        "--from-surface",
        getComputedStyle(document.body).backgroundImage,
      );
      root.style.setProperty(
        "--from-height",
        document.body.offsetHeight + "px",
      );
      root.style.setProperty("--from-top", -scrollY + "px");
    }
    root.style.setProperty("--from-width", innerWidth + "px");
    root.dataset.flight = back ? "back" : "enter";
    timebase = document.timeline.currentTime;
    const logoStart = pose(find("[data-brand]"));
    let near = pose(orb);
    const leaving = back ? 165 : 255;
    // Mount the chosen content before the first animated frame. The selector
    // stays in the foreground just long enough to dissolve away. No timer,
    // navigation request or animation completion sits in the middle of entry.
    if (!back) {
      find("#industryMenu[open]")?.close();
      commit(true);
      timebase = performance.now();
    } else {
      const start = getComputedStyle(orb).transform;
      play(
        orb,
        [
          { transform: start + " scale(1)" },
          { transform: start + " scale(1.04)" },
        ],
        leaving,
        0,
        "cubic-bezier(.42,0,.76,.51)",
      );
    }
    const retiring = back
      ? ".utility,.headline,.showcase,.why,.proof,.related,.chapter,.pricing-layout,footer"
      : ".entry-group,.entry-head>div,.entry-links,.entry-signature,.entry-head .theme-picker";
    for (const node of document.querySelectorAll(retiring)) {
      play(
        node,
        [
          { opacity: 1, transform: "none" },
          {
            opacity: 0,
            transform: back
              ? "translateY(8px)"
              : "scale(1.075) translateY(-5px)",
          },
        ],
        leaving * 0.96,
        0,
        "ease-in",
      );
    }
    if (back) {
      const retreat = play(
        find(".orbit-trace"),
        [
          { opacity: getComputedStyle(find(".orbit-trace")).opacity },
          { opacity: 0 },
        ],
        leaving,
      );
      await retreat.finished.catch(() => {});
      if (stopped) return;
      near = pose(orb);
      clear();
      commit();
      timebase = performance.now();
    } else {
      play(
        find(".entry-sky"),
        [
          { opacity: 1, transform: "scale(1)" },
          { opacity: 0, transform: "scale(1.18)" },
        ],
        leaving,
        0,
        "ease-in",
      );
    }
    const target = pose(orb);
    const length = back ? 655 : 1025;
    const landing = play(
      orb,
      camera(near, target, getComputedStyle(orb).transform, back),
      length,
      0,
      "linear",
    );
    const logo = find("[data-brand]");
    play(
      logo,
      [{ transform: place(logoStart, pose(logo)) }, { transform: "none" }],
      length * 0.85,
      back ? 0 : 75,
      "ease-in-out",
    );
    play(
      find(".gate-colour"),
      [{ opacity: back ? 0 : 1 }, { opacity: back ? 1 : 0 }],
      length * 0.93,
      0,
      "ease-in-out",
    );
    if (back) {
      fade(".entry-sky", 420, 200, "scale(1.12)");
      fade(".entry-group", 400, 240, "scale(.955)");
      fade(".entry-head>div,.entry-links,.entry-signature", 320, 200);
    } else {
      play(find(".orbit-trace"), [{ opacity: 0 }, { opacity: 1 }], 560, 215);
      // Keep the newly arriving headline legible while the bright side
      // of the sphere passes behind it. The shade leaves with the zoom.
      play(
        find(".flight-shade"),
        [
          { opacity: 0, offset: 0 },
          { opacity: 0, offset: 0.18 },
          { opacity: 1, offset: 0.37 },
          { opacity: 1, offset: 0.58 },
          { opacity: 0, offset: 0.87 },
          { opacity: 0, offset: 1 },
        ],
        length,
        0,
        "linear",
      );
      fade(".utility", 445, 245);
      const narrow = innerWidth <= 800;
      fade(
        ".headline",
        505,
        narrow ? 360 : 295,
        narrow ? "translateY(-15px)" : "translateX(-26px)",
      );
      const sample = find(".sample");
      const home = sample ? getComputedStyle(sample).transform : "none";
      fade(".price-intro", 460, 260);
      fade(".plan-board", 525, 385, "translateY(24px)");
      play(
        sample,
        [
          {
            opacity: 0,
            transform: "perspective(1100px) translateY(28px) rotateX(6deg)",
          },
          { opacity: 1, transform: home },
        ],
        475,
        445,
      );
      fade(".trust,.chapter,footer", 440, 365);
    }
    await landing.finished.catch(() => {});
    if (stopped) return;
    cancel();
    finish();
  }
  // Register cancellation before a reduced-motion change can complete.
  return { run, cancel };
}
