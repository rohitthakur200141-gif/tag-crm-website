import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { Html, Head, Main, NextScript } from "next/document";
import { THEMES, DEFAULT_THEME } from "../config";

// The three ramps drive both the comparison and the public journey.
// A single-palette preview maps all three stops to the same set of six values.
const stops = ["entry", "middle", "end"];
function ramp(prefix, shades) {
  return shades
    .map((colour, i) => "--" + prefix + i + ":" + colour + ";")
    .join("");
}
const tokens =
  ":root{" +
  THEMES.map((t, i) => ramp(stops[i], t.shades)).join("") +
  "}" +
  THEMES.map(
    (t) =>
      '[data-theme="' +
      t.id +
      '"]{' +
      stops.map((stop) => ramp(stop, t.shades)).join("") +
      "}",
  ).join("");

// The address changes with the file, so a returning visitor never sees a new page with an old design.
const sheetUrl = (sheet) =>
  "/" +
  sheet +
  ".css?v=" +
  createHash("sha256")
    .update(readFileSync("public/" + sheet + ".css"))
    .digest("hex")
    .slice(0, 8);

// Runs before paint so both returning and direct visitors see the right colour.
const bootstrap = `(function(){
  const colours=${JSON.stringify(Object.fromEntries(THEMES.map((t) => [t.id, t.shades[0]])))};
  const root=document.documentElement;
  // Someone who opens an industry page, for example from Google, sees that page straight away.
  if(root.dataset.sector) root.dataset.admitted="true";
  window.setTagTheme=function(id){
    if(Object.hasOwn(colours,id)) root.dataset.theme=id;
    else delete root.dataset.theme;
    const base=root.dataset.page==='industry'?'amethyst':'${DEFAULT_THEME}';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content','#eef5fd');
    window.dispatchEvent(new Event('themechange'));
  };
  window.setTagTheme(new URLSearchParams(location.search).get("theme"));
  if (!('onpagereveal' in window) && document.referrer && new URL(document.referrer).origin===location.origin) {
    root.classList.add('soft-arrival');
  }
})();`;
export default function Document(props) {
  const { lang = "en", item } = props.__NEXT_DATA__.props.pageProps;
  const compare = props.__NEXT_DATA__.page === "/colours";
  const policy = ["/privacy", "/terms", "/refund", "/contact"].includes(
    props.__NEXT_DATA__.page,
  );
  const guide = props.__NEXT_DATA__.page.endsWith("/crm-for-business");
  const css = compare
    ? ["style", "themes", "compare"]
    : ["style", "industry", "themes", "welcome", "flight", "pricing"];
  const base = item ? THEMES[1] : THEMES[0];
  return (
    <Html
      lang={lang}
      data-page={
        policy || guide
          ? "policy"
          : compare
            ? "compare"
            : item
              ? "industry"
              : "home"
      }
      data-sector={item?.key}
    >
      <Head>
        <meta name="theme-color" content="#eef5fd" />
        <style
          dangerouslySetInnerHTML={{
            __html: tokens + "html{background:#eae8e7;color-scheme:light}",
          }}
        />
        {!compare && !policy && !guide && (
          <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
        )}
        {(guide
          ? ["policy", "guide", "footer", "glass"]
          : policy
            ? ["policy", "footer", "glass"]
            : [...css, "white", "footer", "glass", "compact"]
        ).map((sheet) => (
          <link key={sheet} rel="stylesheet" href={sheetUrl(sheet)} />
        ))}
        <link rel="icon" href="/tag-crm.webp" />
      </Head>
      <body
        className={item ? "industry" : undefined}
        id={item ? "top" : undefined}
      >
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
