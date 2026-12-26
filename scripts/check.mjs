import { readFileSync, existsSync } from "node:fs";
import { strict as assert } from "node:assert";
import { createHash } from "node:crypto";
import { groups, guidePath } from "../content/groups.mjs";
import { reviews, logos } from "../content/proof.mjs";
import { features } from "../content/features.mjs";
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
const sitemap = read("out/sitemap.xml");
const paths = new Set();
// Only real customers who agreed. See content/proof.mjs.
for (const x of [...reviews, ...logos])
  assert(
    x.name &&
      (x.file || (x.company && x.text)) &&
      /^\d{4}-\d\d-\d\d$/.test(x.permission),
    "Review or logo without a name, text or permission date: " +
      (x.company || x.name),
  );
for (const l of logos) assert(existsSync("out" + l.file), l.file);
for (const locale of ["en", "hi"]) {
  const data = JSON.parse(read("content/" + locale + "-industries.json"));
  const main = locale === "hi" ? "/hi/" : "/";
  const home = read("out" + main + "index.html");
  const guide = read("out" + guidePath(locale === "hi") + ".html");
  assert(
    guide.includes('<html lang="' + locale + '"') &&
      guide.includes('id="siteFooter"'),
  );
  assert.equal((guide.match(/<h1[ >]/g) || []).length, 1);
  assert(
    guide.includes("FAQPage") &&
      sitemap.includes(guidePath(locale === "hi") + "</loc>"),
  );
  assert(
    home.includes('href="' + guidePath(locale === "hi") + '"'),
    "the first page links to the guide",
  );
  assert.equal(data.length, 30);
  assert.deepEqual(
    data.map((i) => i.key).sort(),
    groups.flatMap((g) => g[2]).sort(),
  );
  // Search engines dislike pages that repeat each other, so the main words must differ on every page.
  for (const field of [
    "title",
    "description",
    "path",
    "summary",
    "cost",
    "what",
  ])
    assert.equal(new Set(data.map((i) => i[field])).size, 30, field);
  assert.equal((home.match(/id="choice-/g) || []).length, 30);
  // Never a dead button: with nothing chosen it opens the list.
  assert(/id="entryGo"/.test(home) && !/id="entryGo"[^>]*disabled/.test(home));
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
      page.includes('href="/flight.css?v=') &&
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
      assert(page.includes('id="pause"') && page.includes('href="#why"'));
      assert.deepEqual(
        Array.from(page.matchAll(/data-signal="([^"]+)"/g), (m) => m[1]),
        ["sphere", "cube", "growth", "clock", "phone"],
        path,
      );
      assert(page.includes('id="workflow"') && page.includes("data-sector="));
      assert.equal((page.match(/<details[ >]/g) || []).length, 9);
      assert(!page.includes("choice-"));
      assert(page.includes("₹1,199") && page.includes("₹999"));
      const comparePath = pricingPath(path);
      const { key } = data.find((d) => d.path === path);
      const shows = (list) =>
        list.some((x) => !x.only?.length || x.only.includes(key));
      assert.equal(page.includes('class="listen"'), locale === "en", path);
      if (locale === "en") {
        const i = data.find((d) => d.path === path);
        // The same text as script() in scripts/voice.py.
        const text = [
          i.opening + " " + i.emphasis,
          i.summary,
          i.cost,
          ...i.issues.map((x) => x.join(" ")),
          i.notes,
          i.follow,
          i.review,
          "Start your free trial, or request a demo.",
        ].join("\n");
        const mark = createHash("sha256")
          .update(text)
          .digest("hex")
          .slice(0, 12);
        assert.equal(
          voice[i.key]?.text,
          mark,
          "The words on " + path + " changed: run scripts/voice.py again",
        );
        assert(existsSync("out/voice/" + i.key + ".mp3"), path);
      }
      assert(page.includes('href="#pricing"') && !page.includes("data-plans="));
      assert.equal((page.match(/<article id="plan-/g) || []).length, 3);
      assert(page.includes('href="/white.css?v='));
      const compare = read("out" + comparePath + ".html");
      assert(
        compare.includes('href="' + path + '" data-overview'),
        comparePath,
      );
      assert(compare.includes('href="/pricing.css?v='));
      assert(compare.includes('lang="' + locale + '"'));
      assert(
        compare.includes('class="price-page"') &&
          compare.includes('class="price-motion"'),
      );
      assert.equal((compare.match(/<canvas id="field"/g) || []).length, 1);
      assert.equal((compare.match(/<h1[ >]/g) || []).length, 1);
      assert.equal((compare.match(/<article id="plan-/g) || []).length, 3);
      for (const key of ["Calling", "Team", "Premium"])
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
          (p.match(/class="service-icon /g) || []).length === 7 &&
            p.includes('class="automation-prices"') &&
            (p.match(/₹35,000/g) || []).length >= 2 &&
            p.includes("₹41,000") &&
            p.includes("₹21,000"),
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
          locale === "hi"
            ? "Team के सभी फ़ीचर"
            : "Everything in Team, plus we build",
        ),
      );
      assert(!/Coming soon|जल्द उपलब्ध/.test(compare), comparePath);
      assert(
        compare.includes(
          locale === "hi" ? "अपॉइंटमेंट लें" : "Schedule an appointment",
        ),
      );
      const canonical = compare.match(/rel="canonical" href="([^"]+)"/)?.[1];
      assert(canonical?.endsWith(comparePath), comparePath);
      // The price pages stay out of search results: they are the same for every business.
      assert(!sitemap.includes(comparePath + "</loc>"));
      assert(compare.includes('content="noindex,follow"'), comparePath);
      assert(
        page.includes('class="proof trust"') &&
          page.includes('class="proof screens"'),
        path,
      );
      assert.equal(
        page.includes('class="proof reviews"'),
        shows(reviews),
        path,
      );
      assert.equal(page.includes('class="logos"'), shows(logos), path);
      for (const [, shot] of page.matchAll(/src="(\/screens\/[^"?]+)\?v=\d+"/g))
        assert(existsSync("out" + shot), shot);
      assert(
        page.includes('id="why"') && page.includes('class="related"'),
        path,
      );
      const facts = JSON.parse(
        page.match(/<script type="application\/ld\+json"[^>]*>([^<]+)</)[1],
      )["@graph"];
      assert.equal(
        facts.find((f) => f["@type"] === "FAQPage").mainEntity.length,
        9,
      );
      assert(facts.some((f) => f["@type"] === "SoftwareApplication"));
      assert(guide.includes('href="' + path + '"'), "guide links to " + path);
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
      /(?:src|href)="(\/[^"?]+\.(?:js|css|webp|svg))(?:\?v=\w+)?"/g,
    ))
      assert(existsSync("out" + decodeURIComponent(asset)), asset);
    assert(
      sitemap.includes(path + "</loc>") && page.includes("index,follow,max"),
    );
  }
}
assert.equal(paths.size, 62);
assert(read("out/colours.html").includes("0;url=/"));
assert(read("out/white.css").includes(".plan-card"));

// The "See all features" window: every group is [heading, icon, lines], and Hindi has the same groups and lines as English.
// A wrong shape stops the whole page when someone opens the window.
const drawn = [
  ...read("components/Features.jsx")
    .match(/const ICONS = \{([\s\S]*?)\n\};/)[1]
    .matchAll(/^ {2}(\w+):/gm),
].map((m) => m[1]);
for (const plan of ["calling", "team", "business"]) {
  const shape = (lang) =>
    features[lang][plan].map(([, icon, lines]) => [icon, lines.length]);
  for (const lang of ["en", "hi"])
    for (const group of features[lang][plan]) {
      assert.equal(group.length, 3, plan + " " + group[0]);
      const [heading, icon, lines] = group;
      assert(heading && drawn.includes(icon) && lines.length, plan + heading);
      for (const line of lines)
        assert(
          typeof line === "string" || features[lang][line[1]],
          plan + " " + heading,
        );
    }
  assert.deepEqual(shape("en"), shape("hi"), plan);
}
console.log(
  "Verified English and Hindi selectors, 60 inline pricing sections, 60 price pages, motion anchors and Team totals.",
);

// The white theme must not recolour either half of the brand.
assert(
  /html \[data-brand\] img\s*\{\s*filter: none !important;/.test(
    read("out/white.css"),
  ),
);
assert(!read("out/white.css").includes("[data-brand] img:last-child"));
assert(read("out/crm-lettering.svg").includes('fill="#f0b533"'));
