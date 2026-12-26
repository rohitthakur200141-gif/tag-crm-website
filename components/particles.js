// One renderer owns the same points, clock and canvas for the entire visit.
export function createParticles() {
  const $ = (selector) => document.querySelector(selector);
  const events = new AbortController();
  const { signal } = events;
  const field = $("#field"),
    ctx = field.getContext("2d"),
    orb = $(".orb"),
    stage = $(".stage");
  const { sin, cos, PI, sqrt, abs, min, max } = Math,
    tau = 2 * PI,
    clamp = (n, a = 0, b = 1) => max(a, min(b, n));
  const smooth = (n) => clamp(n) ** 2 * (3 - 2 * clamp(n));
  let seed = 171;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const noise = () => rand() + rand() + rand() - 1.5;
  const count = innerWidth < 730 ? 3800 : 6500;
  // All glow sprites live on one texture. Keep a transparent border between
  // cells to avoid colour fringes when a point is smaller than a pixel.
  const lightSteps = 12;
  const stride = 36;
  const sheet = document.createElement("canvas");
  sheet.width = stride * (2 * lightSteps + 1);
  sheet.height = stride * 4;
  const light = sheet.getContext("2d");
  function atlas(colours, index) {
    colours.forEach((color, i) => {
      const x = index * stride + 18,
        y = i * stride + 18;
      const glow = light.createRadialGradient(x, y, 0, x, y, 16);
      for (const [offset, a] of [
        [0, 1],
        [0.26, 1],
        [0.36, 0.74],
        [0.49, 0.19],
        [1, 0],
      ]) {
        glow.addColorStop(offset, "rgba(" + color + "," + a + ")");
      }
      light.fillStyle = glow;
      light.fillRect(x - 16, y - 16, 32, 32);
    });
  }
  function lighting() {
    const stops = ["entry", "middle", "end"].map((prefix) =>
      [3, 4, 5, 3].map((n, i) => {
        const hex = {
          entry: ["#1034AF", "#057BE5", "#03ABB8", "#3733AF"],
          middle: ["#2143D5", "#00A4CA", "#438CF2", "#4939BE"],
          end: ["#16387A", "#2455DE", "#04B2BA", "#4741B7"],
        }[prefix][i];
        return [1, 3, 5].map((offset) => {
          const value = parseInt(hex.slice(offset, offset + 2), 16);
          return value;
        });
      }),
    );
    light.clearRect(0, 0, sheet.width, sheet.height);
    for (let j = 0; j <= 2 * lightSteps; j++) {
      const start = j < lightSteps ? 0 : 1;
      const amount = j / lightSteps - start;
      atlas(
        stops[start].map((rgb, i) =>
          rgb
            .map((v, c) =>
              Math.round(v + (stops[start + 1][i][c] - v) * amount),
            )
            .join(","),
        ),
        j,
      );
    }
  }
  lighting();
  let travel = 0,
    colourTarget = 0,
    sparkleSize = 1;
  const points = [];
  for (let j = 0; j < count; j++) {
    const a = rand() * tau,
      v = rand() * 2 - 1,
      r = sqrt(1 - v * v),
      b = rand() * tau;
    let d = 1 + noise() * 0.064;
    if (j % 9 === 0) d *= rand();
    if (j % 23 === 0) d += rand() * 0.21;
    const sphere = [r * cos(a) * d, v * d, r * sin(a) * d];
    let cube = [rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1];
    cube[j % 3] = rand() > 0.5 ? 1 : -1;
    if (j % 4 !== 0) cube[(j + 1) % 3] = rand() > 0.5 ? 1 : -1;
    cube = cube.map((n) => n * 0.72 + noise() * 0.08);
    // Choose a column independently of the particles reserved for the arrow.
    // A taller column gets more points to keep the density even.
    const bar = b < tau * 0.2 ? 0 : b < tau * 0.54 ? 1 : 2,
      h = 0.47 + bar * 0.44;
    let column = [
      (bar - 1) * 0.6 + (rand() - 0.5) * 0.33,
      0.7 - rand() * h,
      (rand() - 0.5) * 0.31,
    ];
    if (j % 2) column[0] = (bar - 1) * 0.6 + (rand() > 0.5 ? 0.165 : -0.165);
    else column[2] = rand() > 0.5 ? 0.155 : -0.155;
    if (j % 6 === 0) {
      let t = rand();
      column = [t * 1.7 - 0.88, -0.07 - 0.97 * t * t, 0];
    }
    if (j % 13 === 0) {
      let t = rand();
      column = [0.82 - (rand() > 0.5 ? 0.04 : 0.36) * t, -1.04 + 0.24 * t, 0];
    }
    const clock = [0.91 * cos(b), 0.91 * sin(b), 0.12 * noise()];
    if (j % 5 === 0) {
      let L = rand() * 0.6;
      clock[0] = 0;
      clock[1] = -L;
    }
    if (j % 7 === 0) {
      let L = rand() * 0.45;
      clock[0] = L;
      clock[1] = 0.48 * L;
    }
    if (j % 8 === 0) {
      let t = (PI * (Math.floor(j / 8) % 12)) / 6,
        L = 0.8 - rand() * 0.12;
      clock[0] = L * cos(t);
      clock[1] = L * sin(t);
    }
    let t = rand() * 1.54,
      phone;
    // Curved receiver with rounded earpieces on the ends.
    let radius = 1 + noise() * 0.2;
    phone = [0.32 - radius * cos(t), radius * sin(t) - 0.32, noise() * 0.21];
    if (j % 2 === 0) {
      let dx = (rand() - 0.5) * 0.47,
        dy = (rand() - 0.5) * 0.37;
      let X = -0.58 + dx + 0.38 * dy,
        Y = -0.53 + dy - 0.38 * dx;
      phone = j % 4 === 0 ? [X, Y, noise() * 0.33] : [-Y, -X, noise() * 0.33];
    }
    points.push({
      forms: [sphere, cube, column, clock, phone].map((v, i) =>
        i > 1 ? v.map((x) => x + noise() * (i === 2 ? 0.034 : 0.065)) : v,
      ),
      a,
      // The clock's hands: 1 minute, 2 hour (the order matches the shape above).
      hand: j % 8 === 0 ? 0 : j % 7 === 0 ? 2 : j % 5 === 0 ? 1 : 0,
      light: rand(),
      color: j % 7 < 3 ? 0 : j % 7 < 5 ? 1 : j % 7 === 5 ? 2 : 3,
      size: 1.14 + rand() ** 3 * 2.4 + (j % 53 === 0 ? 3 : 0),
    });
  }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let journey, header, example, benefits, workflow, price;
  const trace = $(".orbit-trace");
  const layout = matchMedia("(max-width: 800px)");

  const anchor = (name) => $('[data-signal="' + name + '"]');
  let playing = !reduce.matches;
  // On phones every section has its own picture in the flow of the page (.shape-band):
  // it forms when it scrolls into view, stays in motion and never covers the text.
  let bands = [];
  const watch = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const band = bands.find((b) => b.el === entry.target);
        if (!band) continue;
        band.visible = entry.isIntersecting;
        if (!entry.isIntersecting) band.form = band.goal = band.shape - 1;
        else if (entry.intersectionRatio >= 0.89) band.goal = band.shape;
        if (!playing) band.form = band.goal = band.shape;
      }
      dirty = true;
      request();
    },
    // Drawn from 160px before it is on screen, so it is never missing after a fast scroll.
    { rootMargin: "160px 0px", threshold: [0, 0.9] },
  );
  let dirty = true,
    visible = true,
    frame = 0,
    scrollFrame = 0;
  let form = 0,
    goal = 0,
    time = 0,
    last = 0,
    x = 0,
    y = 0,
    targetX = 0,
    targetY = 0;
  let route;
  const lerp = (a, b, t) => a + (b - a) * t;

  // Work in projected sphere radii. The DOM canvas follows the camera during
  // scroll and zoom, so window-relative pointer coordinates would drift.
  let pointer = null,
    strength = 0,
    focusX = 0,
    focusY = 0;
  let driftX = 0,
    driftY = 0,
    turn = 0,
    orbitTime = 0;
  function release() {
    pointer = null;
    targetX = targetY = 0;
  }
  function follow(e) {
    if (!playing || !e.isPrimary) return;
    pointer = { x: e.clientX, y: e.clientY };
    targetX = e.clientX / innerWidth - 0.5;
    targetY = e.clientY / innerHeight - 0.5;
    request();
  }
  function steer(dt) {
    const sphere = 1 - smooth(form / 0.86);
    let near = 0;
    if (
      playing &&
      pointer &&
      sphere &&
      !document.documentElement.dataset.flight &&
      !document.querySelector("dialog[open]")
    ) {
      const rect = field.getBoundingClientRect();
      const radius = rect.width * 0.347;
      if (radius > 1) {
        const px = (pointer.x - rect.left - rect.width / 2) / radius;
        const py = (pointer.y - rect.top - rect.height / 2) / radius;
        near = 1 - smooth((Math.hypot(px, py) - 1.02) / 0.4);
        if (near > 0) {
          const catchUp = strength < 0.005 ? 1 : 1 - Math.exp(-dt / 46);
          focusX = lerp(focusX, px, catchUp);
          focusY = lerp(focusY, py, catchUp);
        }
      }
    }
    strength = lerp(
      strength,
      near,
      1 - Math.exp(-dt / (near > strength ? 120 : 225)),
    );
    if (strength < 0.001 && !near) strength = 0;
    const influence = strength * sphere;
    orbitTime += dt * 0.001 * influence;
    // The body lags behind the much quicker local response. A small orbit
    // keeps the centre floating while the pointer rests on the surface.
    const ease = 1 - Math.exp(-dt / 180);
    driftX = lerp(
      driftX,
      influence * (focusX * 0.165 + 0.032 * sin(orbitTime * 1.8)),
      ease,
    );
    driftY = lerp(
      driftY,
      influence * (focusY * 0.147 + 0.028 * cos(orbitTime * 1.8)),
      ease,
    );
    turn = (turn + influence * dt * 0.00063) % tau;
    return influence;
  }

  function request() {
    if (!frame && (visible || bands.some((b) => b.visible)) && !document.hidden)
      frame = requestAnimationFrame(render);
  }
  function measure() {
    // The selector shares the renderer but has no scroll sequence.
    if (journey) {
      const bar = header.offsetHeight;
      journey.style.setProperty("--nav-h", bar + "px");
      const narrow = layout.matches;
      const first = example.getBoundingClientRect();
      // On a phone the picture starts right under the business name.
      const origin =
        (narrow
          ? $(".headline .sector-name").getBoundingClientRect().bottom
          : first.top) - header.getBoundingClientRect().bottom;
      journey.style.setProperty("--origin-y", origin + "px");
      const h = stage.clientHeight;
      const side = orb.clientWidth;
      const topOf = (el) =>
        el.getBoundingClientRect().top + window.scrollY - bar;
      const edge = topOf(benefits);
      const headline = $(".headline");
      const clearTop = Math.max(
        origin + first.height,
        topOf(headline) + headline.offsetHeight,
      );
      const clearBottom = topOf(benefits.querySelector(".chapter-copy"));
      const bounds = benefits.getBoundingClientRect();
      // The last stop is the end of the journey; the footer comes after it.
      const below = parseFloat(getComputedStyle(journey).paddingBottom) || 0;
      const end = Math.max(
        0,
        journey.getBoundingClientRect().bottom + window.scrollY - innerHeight,
      );
      // Each section has a period of rest with a fully formed silhouette.
      // Recalculate these stops when an answer opens or a translation wraps.
      const cube = Math.max(edge - h * 0.51, edge * 0.34);
      const chart = Math.max(cube + 90, edge - h * 0.095);
      const clock = topOf(workflow) - h * 0.115;
      const lastStop = max(4, end);
      const third = clamp(clock, 3, lastStop * 0.91);
      const second = clamp(chart, 2, third * 0.9);
      const firstStop = clamp(cube, 1, second * 0.87);
      route = {
        narrow,
        origin,
        h,
        openY: (clearTop + clearBottom) / 2,
        openScale: clamp(
          (clearBottom - clearTop - 26) / (0.89 * side),
          0.22,
          0.53,
        ),
        stops: [0, firstStop, second, third, lastStop],
        startX: first.left + first.width * 0.5,
        startY: clamp(origin + first.height * 0.32, h * 0.385, h * 0.52),
        leftX: bounds.left + bounds.width * 0.194,
        leftScale: min(1.04, (bounds.width * 0.51) / side, (h * 1.08) / side),
        phoneScale: min(
          0.94,
          (price.offsetHeight * 1.33) / side,
          (bounds.width * 0.46) / side,
        ),
        phoneY: h - below - price.offsetHeight * 0.5,
      };
    }
    const pixels = max(
      1,
      Math.floor(orb.clientWidth * min(devicePixelRatio || 1, 1.85)),
    );
    // During the approach use the selector's higher resolution so the
    // existing stars stay sharp on the way to their smaller resting size.
    const hold = document.documentElement.dataset.flight === "enter";
    const size = hold ? max(pixels, field.width) : pixels;
    const changed = field.width !== size || field.height !== size;
    if (changed) field.width = field.height = size;
    let resized = changed;
    for (const { canvas } of bands) {
      const side = Math.floor(
        canvas.clientWidth * min(devicePixelRatio || 1, 1.85),
      );
      if (side && canvas.width !== side) {
        canvas.width = canvas.height = side;
        resized = true;
      }
    }
    position();
    if (resized) redraw();
  }
  function position() {
    scrollFrame = 0;
    if (route) {
      const {
        narrow,
        origin,
        h,
        openY,
        openScale,
        stops,
        startX,
        startY,
        leftX,
        leftScale,
        phoneY,
        phoneScale,
      } = route;
      const scroll = clamp(window.scrollY, 0, stops[4]);
      let index = 0;
      while (index < 3 && scroll > stops[index + 1]) index++;
      const phase = clamp(
        (scroll - stops[index]) / max(1, stops[index + 1] - stops[index]),
      );
      // The model follows the scroll position but settles on a readable
      // shape even if scrolling stops halfway between two sections.
      const blend = smooth((phase - 0.21) / 0.59);
      // On a phone the opening picture only turns from the sphere into the cube.
      const progress = narrow
        ? smooth((window.scrollY / max(1, origin + h) - 0.12) / 0.45)
        : index + blend;
      goal = Math.round(progress);
      if (!playing || !last) form = goal;
      let cx, cy, scale;
      if (narrow) {
        cx = stage.clientWidth * 0.5;
        cy = h * 0.48;
        scale = 1 - 0.1 * progress;
      } else {
        const crossing = playing
          ? smooth((scroll / stops[2] - 0.09) / 0.8)
          : Number(goal >= 1.5);
        // Travel through the measured gap between the headline and the
        // benefits, including when a translation takes an extra line.
        const bridge =
          smooth(crossing / 0.32) * (1 - smooth((crossing - 0.73) / 0.26));
        const dock = playing
          ? smooth((phase - 0.08) / 0.87)
          : Number(phase > 0.5);
        const finish = index === 3 ? dock : 0;
        cx = lerp(startX, leftX, crossing);
        cy = lerp(startY, h * 0.52, crossing);
        cy = lerp(cy, clamp(openY - scroll, h * 0.23, h * 0.82), bridge);
        cy = lerp(cy, clamp(phoneY, h * 0.4, h * 0.77), finish);
        scale = lerp(lerp(1, leftScale, crossing), openScale, bridge);
        scale = lerp(scale, phoneScale, finish);
      }
      orb.style.transform =
        "translate3d(" +
        cx.toFixed(2) +
        "px," +
        cy.toFixed(2) +
        "px,0) translate(-50%,-50%) scale(" +
        scale.toFixed(4) +
        ")";
      trace.style.opacity = String(1 - smooth(progress * 1.4));
      colourTarget = 0.7 + 1.26 * clamp(progress / 4);
    }
    dirty = true;
    request();
  }
  function onScroll() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(position);
  }

  const resize = new ResizeObserver(measure);
  function setMotion(on) {
    playing = on;
    if (!on) {
      release();
      x = y = strength = driftX = driftY = 0;
      for (const band of bands) band.form = band.goal = band.shape;
    }
    position();
  }
  function connect() {
    release();
    resize.disconnect();
    cancelAnimationFrame(scrollFrame);
    scrollFrame = 0;
    journey = $(".journey");
    header = $("header");
    example = anchor("cube");
    benefits = anchor("growth");
    workflow = anchor("clock");
    price = anchor("phone");
    for (const el of [header, example, benefits, workflow, price])
      if (el) resize.observe(el);
    watch.disconnect();
    bands = [...document.querySelectorAll(".journey .shape-band")].map((el) => {
      const canvas = el.querySelector("canvas"),
        shape = Number(el.dataset.shape);
      const at = playing ? shape - 1 : shape;
      return {
        el,
        canvas,
        pen: canvas.getContext("2d"),
        shape,
        form: at,
        goal: at,
      };
    });
    for (const { el } of bands) watch.observe(el);
    if (!journey) {
      route = null;
      goal = 0;
      colourTarget = $(".price-page") ? 1.3 : 0;
      if (!playing) form = 0;
      orb.style.removeProperty("transform");
      trace.style.removeProperty("opacity");
    }
    visible = true;
    measure();
    if (!playing && dirty) redraw();
  }
  function redraw() {
    // A resolution change clears canvas pixels. Redraw in this same frame,
    // retaining the current simulation time, before the browser can paint.
    cancelAnimationFrame(frame);
    frame = 0;
    render(performance.now());
  }
  window.addEventListener("scroll", onScroll, { passive: true, signal });
  window.addEventListener("pageshow", measure, { signal });
  function render(now) {
    frame = 0;
    if (!visible && !bands.some((b) => b.visible)) return;
    if (!dirty && (!playing || now - last < (pointer || strength ? 14 : 28))) {
      if (playing) request();
      return;
    }
    const dt = clamp(now - last, 0, 60);
    if (!last || !playing) travel = colourTarget;
    else travel += (colourTarget - travel) * (1 - Math.exp(-dt * 0.0058));
    last = now;
    if (playing) time += dt * 0.001;
    dirty = false;
    form += (goal - form) * (1 - Math.exp(-dt * 0.009));
    const hover = steer(dt);
    const ease = 1 - Math.exp(-dt / 280);
    x = lerp(x, targetX, ease);
    y = lerp(y, targetY, ease);
    if (abs(goal - form) < 0.0005) form = goal;
    const weight = route?.narrow ? 1.4 : 1;
    sparkleSize = playing
      ? lerp(sparkleSize, weight, 1 - Math.exp(-dt * 0.006))
      : weight;
    if (visible) paint(ctx, field.width, form, hover, travel, true);
    for (const band of bands) {
      if (!band.visible || !band.canvas.width) continue;
      band.form += (band.goal - band.form) * (1 - Math.exp(-dt * 0.0045));
      if (abs(band.goal - band.form) < 0.0005) band.form = band.goal;
      paint(
        band.pen,
        band.canvas.width,
        band.form,
        0,
        0.7 + (1.26 * band.shape) / 4,
        false,
      );
    }
    if (playing) request();
  }
  // Every finished shape keeps moving: the chart swells, the clock runs, the phone rings.
  const spot = [0, 0, 0];
  function pose(p, i, ring) {
    const src = p.forms[i];
    spot[0] = src[0];
    spot[1] = src[1];
    spot[2] = src[2];
    let turned = 0;
    if (i === 2)
      spot[1] =
        0.7 - (0.7 - src[1]) * (0.93 + 0.1 * sin(time * 1.9 - src[0] * 1.7));
    else if (i === 3 && p.hand) turned = time * (p.hand === 1 ? 0.8 : 0.0667);
    else if (i === 4) turned = ring;
    if (turned && playing) {
      const c = cos(turned),
        s = sin(turned);
      spot[0] = src[0] * c - src[1] * s;
      spot[1] = src[0] * s + src[1] * c;
    }
  }
  function paint(ctx, m, form, hover, travel, main) {
    const shape = min(3, Math.floor(form)),
      mix = smooth(form - shape),
      q = m * 0.347;
    // Two short rings, then a rest.
    const beat = time % 2.6;
    const ring =
      beat < 1.3 ? 0.13 * sin(time * 27) * sin((beat / 0.65) * PI) ** 2 : 0;
    const inChart = smooth(form - 1) * (1 - smooth(form - 2));
    const spin =
      time * (route?.narrow ? 0.36 : 0.145) +
      0.48 +
      (main ? orbitTime * 0.24 : 0);
    // Rotate the sphere before the other forms blend in so the chart and
    // clock stay upright even after several complete revolutions.
    const rollC = main ? cos(turn) : 1,
      rollS = main ? sin(turn) : 0;
    const bodyX = 0.5 * m + (main ? q * driftX : 0),
      bodyY = 0.5 * m + (main ? q * driftY : 0);
    const gap = q * 0.215 * hover,
      reach = q * 0.58;
    const px = m * 0.5 + q * focusX,
      py = m * 0.5 + q * focusY;
    const facing = lerp(0.47, 0.34, inChart) * sin(time * 0.95);
    // Return to the front via the shortest arc as the chart appears.
    let rot =
      spin +
      Math.atan2(sin(facing - spin), cos(facing - spin)) * smooth(form - 1) +
      x * lerp(0.42, 0.19, inChart);
    let tilt =
      (0.15 + 0.23 * sin(time * 0.62)) * (1 - smooth(form - 1)) + y * 0.29;
    let c = cos(rot),
      s = sin(rot),
      ct = cos(tilt),
      st = sin(tilt);
    // Enlarge only the dots on the sphere. Keep the projected radius q,
    // particle positions and the later scroll shapes at their original scale.
    const sphereDotScale = lerp(1.35, 1, smooth(form));
    const pointScale = (m / 440) * sparkleSize * sphereDotScale;
    ctx.clearRect(0, 0, m, m);
    ctx.globalCompositeOperation = "source-over";
    for (let j = 0; j < count; j++) {
      const p = points[j];
      pose(p, shape, ring);
      let A = shape ? spot[0] : spot[0] * rollC - spot[1] * rollS,
        B = shape ? spot[1] : spot[0] * rollS + spot[1] * rollC,
        D = spot[2];
      if (mix) {
        pose(p, shape + 1, ring);
        A = lerp(A, spot[0], mix);
        B = lerp(B, spot[1], mix);
        D = lerp(D, spot[2], mix);
      }
      let z = D * c - A * s,
        X = A * c + D * s,
        Y = B * ct - z * st,
        Z = z * ct + B * st;
      const w = 1 / (1 - Z * 0.17),
        f =
          1 +
          0.018 * sin(time * 1.4 + X * 6 + Y * 3) +
          0.022 * sin(time * 1.14 + p.a * 5);
      let u = bodyX + X * q * w * f,
        v = bodyY + Y * q * w * f;
      // A small part of the original cloud travels around the opening.
      // The orbit inclines in depth, with a brighter, larger near side.
      // Ease these particles out from the shell and back without spawning
      // additional points or leaving a trail as the cursor moves.
      if (hover > 0 && j % 53 === 7) {
        const t = smooth(hover);
        const a = p.a + orbitTime * (2.34 + 0.36 * p.light);
        const depth = sin(a);
        const distance = (q * (0.232 + 0.035 * p.light)) / (1 - 0.09 * depth);
        u = lerp(u, px + cos(a) * distance, t);
        v = lerp(v, py + depth * distance * 0.91, t);
        Z = lerp(Z, 0.28 + 0.75 * depth, t);
      } else if (gap > 0) {
        const dx = u - px,
          dy = v - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < reach * reach) {
          const d = sqrt(d2);
          const envelope = 1 - smooth(d / reach);
          // Push both the near and far surfaces out of the centre. Offset
          // the path by depth for a curved, turning lip around the opening.
          const phase = orbitTime * 3.2 + Z * 1.3 + p.a;
          const angle =
            Math.atan2(dy, dx) +
            envelope * hover * (1.28 + 0.41 * Z + 0.34 * sin(phase));
          const r = d + gap * envelope * (1 + 0.09 * cos(phase) + 0.08 * Z);
          u = px + cos(angle) * r;
          v = py + sin(angle) * r;
          Z += envelope * hover * (0.29 + 0.15 * sin(phase));
        }
      }
      const pulse = 0.76 + 0.24 * sin(time * (1.7 + p.light * 2) + p.a * 12);
      let radius =
        p.size * pointScale * (0.83 + 0.26 * Z) * (0.7 + pulse * 0.5);
      ctx.globalAlpha = clamp(
        (0.72 + 0.46 * p.light) * pulse * (0.83 + 0.34 * Z),
      );
      ctx.drawImage(
        sheet,
        2 +
          stride *
            Math.round(
              lightSteps * clamp(travel + 0.21 + X * 0.51 + Y * 0.12, 0, 2),
            ),
        2 + stride * p.color,
        32,
        32,
        u - radius,
        v - radius,
        radius * 2,
        radius * 2,
      );
    }
  }
  window.addEventListener(
    "themechange",
    () => {
      lighting();
      measure();
    },
    { signal },
  );

  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) release();
      request();
    },
    { signal },
  );
  window.addEventListener("resize", measure, { signal });
  const passive = { passive: true, signal };
  window.addEventListener("pointermove", follow, passive);
  window.addEventListener("pointerdown", follow, passive);
  window.addEventListener(
    "pointerup",
    (e) => {
      if (e.pointerType !== "mouse") release();
    },
    passive,
  );
  window.addEventListener("pointercancel", release, passive);
  document.documentElement.addEventListener("pointerleave", release, passive);
  window.addEventListener("blur", release, { signal });
  const observer = new IntersectionObserver((entries) => {
    visible = entries[0].isIntersecting;
    request();
  });
  observer.observe(stage);
  return {
    connect,
    settle: measure,
    setMotion,
    dispose() {
      resize.disconnect();
      observer.disconnect();
      watch.disconnect();
      bands = [];
      events.abort();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrollFrame);
      visible = false;
    },
  };
}
