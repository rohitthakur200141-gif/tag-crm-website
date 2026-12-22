import { copyFile, readFile, writeFile } from "node:fs/promises";
import nextEnv from "@next/env";
import { missing } from "../business.mjs";
// Same settings files as "next build" (.env.production.local), so the sitemap and the pages use one address.
nextEnv.loadEnvConfig(process.cwd(), false, { info() {}, error: console.error });
await copyFile("out/hi.html", "out/hi/index.html");
const base = "https://tag-crm.rohitthakur200141.chatgpt.site";
const url = (process.env.NEXT_PUBLIC_SITE_URL || "https://thetagcrm.com").replace(/\/$/, "");
for (const name of ["robots.txt", "sitemap.xml", "llms.txt"]) {
  const path = "out/" + name;
  await writeFile(path, (await readFile(path, "utf8")).replaceAll(base, url));
}

// The policy pages join the sitemap once every business detail is filled in.
if (missing.length) {
  console.warn(
    "Policy pages still need these in business.mjs: " + missing.join(", "),
  );
} else {
  const path = "out/sitemap.xml";
  const extra = ["privacy", "terms", "refund", "contact"]
    .map((p) => "  <url>\n    <loc>" + url + "/" + p + "</loc>\n  </url>\n")
    .join("");
  await writeFile(
    path,
    (await readFile(path, "utf8")).replace("</urlset>", extra + "</urlset>"),
  );
}
