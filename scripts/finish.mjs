import { copyFile, readFile, writeFile } from "node:fs/promises";
import nextEnv from "@next/env";
import { missing } from "../business.mjs";
import { groups, guidePath } from "../content/groups.mjs";
import { plans, money, websiteFrom, adsFrom } from "../pricing.mjs";
// Same settings files as "next build" (.env.production.local), so the sitemap and the pages use one address.
nextEnv.loadEnvConfig(process.cwd(), false, { info() {}, error: console.error });
await copyFile("out/hi.html", "out/hi/index.html");
const site = "https://thetagcrm.com";
const url = (process.env.NEXT_PUBLIC_SITE_URL || site).replace(/\/$/, "");
await writeFile(
  "out/robots.txt",
  (await readFile("out/robots.txt", "utf8")).replaceAll(site, url),
);

const industries = async (lang) =>
  JSON.parse(await readFile("content/" + lang + "-industries.json", "utf8"));
const en = await industries("en"),
  hi = await industries("hi");

// sitemap.xml: every page for search engines, each with its other language. The price pages are left out
// on purpose, because they say the same for every business.
const pairs = [
  ["/", "/hi/"],
  [guidePath(false), guidePath(true)],
  ...en.map((i) => [i.path, hi.find((h) => h.key === i.key).path]),
];
const entry = (path, pair) =>
  "  <url>\n    <loc>" + url + path + "</loc>\n" +
  (pair
    ? [["en", pair[0]], ["hi", pair[1]], ["x-default", pair[0]]]
        .map(
          ([lang, to]) =>
            '    <xhtml:link rel="alternate" hreflang="' + lang + '" href="' + url + to + '"/>\n',
        )
        .join("")
    : "") +
  "  </url>\n";
// The policy pages join once every business detail is filled in.
if (missing.length)
  console.warn("Policy pages still need these in business.mjs: " + missing.join(", "));
await writeFile(
  "out/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    pairs.flatMap((pair) => pair.map((path) => entry(path, pair))).join("") +
    (missing.length
      ? ""
      : ["/privacy", "/terms", "/refund", "/contact"].map((p) => entry(p)).join("")) +
    "</urlset>\n",
);

// llms.txt: a plain summary for AI assistants such as ChatGPT and Claude.
const link = (i) => "- [" + i.heading + "](" + url + i.path + "): " + i.summary;
await writeFile(
  "out/llms.txt",
  `# TAG CRM by TaskAura Global

> TAG CRM is a simple calling CRM for businesses in India and elsewhere. It keeps every enquiry, call, note and follow-up in one list and reminds the team whom to call next. It works in the browser of a phone or computer, in English and Hindi.

## Start here

- [Home](${url}/)
- [What is a CRM and why does a business need one?](${url}${guidePath(false)})
- [Hindi home](${url}/hi/)
- [Hindi guide](${url}${guidePath(true)})

## Price

Every account starts with ${plans.trialDays} days free, with the Team features${plans.autopay ? ". Auto-pay is set up first, nothing is paid that day, and it can be cancelled anytime" : " and no card"}. Calling costs ${money(plans.calling)} for 28 days for one user, or ${money(plans.yearly.calling)} a month paid yearly. Team includes Calling and costs ${money(plans.team)} per user for 28 days, or ${money(plans.yearly.team)} a month paid yearly, with 10% off for six or more users. Automation is not included: WhatsApp automation starts from ₹35,000 and Instagram automation starts from ₹35,000, both one-time. Website development starts from ${money(websiteFrom)} one-time and Meta ads from ${money(adsFrom)} per month. App and software development, and the Premium plan, are quoted after an appointment with an expert.

Calls go through the user's own phone and SIM. In-CRM dialling, call recording with AI summaries, company caller ID and direct property portal connections are Premium features, built on request.

${groups
  .map(
    ([name, , keys]) =>
      "## " + name + "\n\n" + keys.map((key) => link(en.find((i) => i.key === key))).join("\n"),
  )
  .join("\n\n")}

## हिन्दी

${hi.map(link).join("\n")}
`,
);
