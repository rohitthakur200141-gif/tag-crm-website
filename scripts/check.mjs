import { readFileSync, existsSync } from "node:fs";
import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { plans, teamBill, money, pricingPath } from "../pricing.mjs";
assert.equal(money(plans.calling), "₹999");
assert.equal(money(plans.team), "₹1,199");
assert.equal(plans.team - plans.calling, 200);
assert.equal(teamBill(3).total, 3597);
assert.deepEqual(teamBill(5), { users: 5, total: 5995, saving: 0 });
assert.deepEqual(teamBill(6), { users: 6, total: 6475, saving: 719 });
assert.deepEqual(teamBill(6, "year"), { users: 6, total: 64735, saving: 7193 });
assert.equal(teamBill(3, "year").total, 35964);
assert.equal(money(teamBill(6).total), "₹6,475");
assert.equal(teamBill(10).total, 10791);
for (const invalid of [1, 2.5, 201, NaN])
  assert.throws(() => teamBill(invalid), RangeError);
for (let n = plans.minUsers; n <= plans.maxUsers; n++) {
  const bill = teamBill(n);
  assert.equal(
    Math.round((bill.total + bill.saving) * 100),
    plans.team * n * 100,
  );
  assert.equal(bill.saving > 0, n >= 6);
}
const read = (p) => readFileSync(p, "utf8");
const voice = JSON.parse(read("content/voice.json"));

function checkBrand(page, placements) {
  for (const placement of placements)
    assert(page.includes('data-brand="' + placement + '"'), placement);
  for (const asset of ["taskaura-global.webp", "crm-lettering.svg"]) {
    assert.equal(
      page.split('src="/' + asset + '"').length - 1,
      // The footer shows the company logo once more.
      placements.length +
        (asset === "taskaura-global.webp" && page.includes('id="siteFooter"')
          ? 1
          : 0),
    );
    assert(existsSync("out/" + asset));
  }
  assert(!page.includes('src="/tag-crm.webp"'));
}
const paths = new Set();
for (const locale of ["en", "hi"]) {
  const data = JSON.parse(read("content/" + locale + "-industries.json"));
  const main = locale === "hi" ? "/hi/" : "/";
  const home = read("out" + main + "index.html");
  assert.equal(data.length, 18);
  assert.equal((home.match(/id="choice-/g) || []).length, 18);
  assert(/id="entryGo"[^>]*disabled/.test(home));
  assert(!home.includes('class="motion-track"'));
  assert(home.includes('class="gate-layer"'));
  assert(home.includes('id="industryMenu"') && !home.includes('id="crm"'));
  assert.equal((home.match(/<main[ >]/g) || []).length, 1);
  for (const i of data)
    assert(
      i.preview && i.stages.length === 3 && i.notes && i.follow && i.review,
    );
  for (const { path } of [{ path: main }, ...data]) {
    assert(!paths.has(path));
    paths.add(path);
    const page = path === main ? home : read("out" + path + ".html");
    checkBrand(page, path === main ? ["entry"] : ["industry"]);
    assert(page.includes('<html lang="' + locale + '"'));
    assert.equal((page.match(/<h1[ >]/g) || []).length, 1);
    assert(page.includes('rel="canonical"'));
    assert(
      page.includes(
        'data-page="' + (path === main ? "home" : "industry") + '"',
      ) && page.includes("/themes.css"),
    );
    for (const theme of ["cherry", "amethyst", "sapphire"])
      assert(page.includes('data-colour="' + theme + '"'));
    assert.equal((page.match(/data-colour="/g) || []).length, 3);
    for (const stop of ["entry", "middle", "end"]) {
      for (let n = 0; n < 6; n++) assert(page.includes("--" + stop + n + ":#"));
    }
    assert(!page.includes("₹1,299"));
    assert.equal((page.match(/<canvas id="field"/g) || []).length, 1, path);
    assert(
      page.includes('href="/flight.css"') &&
        page.includes('class="gate-colour"'),
      path,
    );
    assert(!/src="\/(particles|app)\.js"/.test(page), path);
    assert(!/qa-read|Timing report|slowcheck/.test(page), path);
    if (path !== main) {
      assert(
        page.includes('class="journey"') &&
          page.includes('class="motion-track"'),
      );
      assert(page.includes('id="siteFooter"') && page.includes("/footer.css"));
      assert.deepEqual(
        Array.from(page.matchAll(/data-shape="(\d)"/g), (m) => m[1]),
        ["2", "3", "4"],
        path,
      );
      assert(page.includes('id="pause"') && page.includes('href="#benefits"'));
      assert.deepEqual(
        Array.from(page.matchAll(/data-signal="([^"]+)"/g), (m) => m[1]),
        ["sphere", "cube", "growth", "clock", "phone"],
        path,
      );
      assert(
        page.includes('id="workflow"') &&
          page.includes("data-sector=") &&
          page.includes("tag-industry"),
      );
      assert.equal((page.match(/<details[ >]/g) || []).length, 5);
      assert(!page.includes("choice-"));
      assert(page.includes("₹1,199") && page.includes("₹999"));
      const comparePath = pricingPath(path);
      assert.equal(page.includes('class="listen"'), locale === "en", path);
      if (locale === "en") {
        const i = data.find((d) => d.path === path);
        // The same text as script() in scripts/voice.py.
        const text = [
          i.opening + " " + i.emphasis,
          i.summary,
          ...i.issues.map((x) => x.join(" ")),
          i.notes,
          i.follow,
          i.review,
          "Start your free trial, or request a demo.",
        ].join("\n");
        const mark = createHash("sha256").update(text).digest("hex").slice(0, 12);
        assert.equal(
          voice[i.key]?.text,
          mark,
          "The words on " + path + " changed: run scripts/voice.py again",
        );
        assert(existsSync("out/voice/" + i.key + ".mp3"), path);
      }
      assert(page.includes('href="#pricing"') && !page.includes("data-plans="));
      assert.equal((page.match(/<article id="plan-/g) || []).length, 3);
      assert(page.includes('href="/white.css"'));
      const compare = read("out" + comparePath + ".html");
      assert(
        compare.includes('href="' + path + '" data-overview'),
        comparePath,
      );
      assert(compare.includes('href="/pricing.css"'));
      assert(compare.includes('lang="' + locale + '"'));
      assert(
        compare.includes('class="price-page"') &&
          compare.includes('class="price-motion"'),
      );
      assert.equal((compare.match(/<canvas id="field"/g) || []).length, 1);
      assert.equal((compare.match(/<h1[ >]/g) || []).length, 1);
      assert.equal((compare.match(/<article id="plan-/g) || []).length, 3);
      for (const key of ["Calling", "Team", "Business"])
        assert(compare.includes('data-plan="' + key + '"'));
      assert(
        compare.includes("₹999") &&
          compare.includes("₹1,199") &&
          compare.includes("₹200") &&
          compare.includes("₹3,597") &&
          compare.includes("10%"),
      );
      for (const p of [page, compare])
        assert(
          p.includes('class="automation-prices"') &&
            (p.match(/₹35,000/g) || []).length >= 2,
          path,
        );
      assert(!compare.includes("₹1,299") && !compare.includes("₹1,999"));
      assert(
        compare.includes(
          locale === "hi"
            ? "Calling के सभी फ़ीचर"
            : "Everything in Calling, plus",
        ),
      );
      assert(
        compare.includes(
          locale === "hi" ? "Team के सभी फ़ीचर" : "Everything in Team, plus",
        ),
      );
      assert(compare.includes(locale === "hi" ? "जल्द उपलब्ध" : "Coming soon"));
      const canonical = compare.match(/rel="canonical" href="([^"]+)"/)?.[1];
      assert(canonical?.endsWith(comparePath), comparePath);
      assert(read("out/sitemap.xml").includes(comparePath + "</loc>"));
      assert(
        compare.includes('hrefLang="hi"') || compare.includes('hreflang="hi"'),
      );
      assert.equal(
        compare.match(/data-sector="([^"]+)"/)?.[1],
        page.match(/data-sector="([^"]+)"/)?.[1],
      );
      assert(home.includes('data-url="' + path + '"'));
      assert(page.includes('href="' + main + '#industryGate"'));
    }
    for (const [, asset] of page.matchAll(
      /(?:src|href)="(\/[^"]+\.(?:js|css|webp|svg))"/g,
    ))
      assert(existsSync("out" + decodeURIComponent(asset)), asset);
    assert(read("out/sitemap.xml").includes(path + "</loc>"));
  }
}
assert.equal(paths.size, 38);
assert(read("out/colours.html").includes("0;url=/"));
assert(read("out/white.css").includes(".plan-card"));
console.log(
  "Verified English and Hindi selectors, 36 inline pricing sections, 36 legacy links, motion anchors and Team totals.",
);

// The white theme must not recolour either half of the brand.
assert(/html \[data-brand\] img\s*\{\s*filter: none !important;/.test(read("out/white.css")));
assert(!read("out/white.css").includes("[data-brand] img:last-child"));
assert(read("out/crm-lettering.svg").includes('fill="#f0b533"'));
