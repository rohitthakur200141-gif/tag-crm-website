import { APP_URL, signupUrl } from "../config";
import { groupOf, guidePath } from "../content/groups.mjs";
import en from "../content/en-industries.json";
import hn from "../content/hi-industries.json";

export const STUDY =
  "https://hbr.org/2011/03/the-short-life-of-online-sales-leads";

export function Study({ hi }) {
  return (
    <p className="why-study">
      {hi
        ? "Harvard Business Review में छपे एक अध्ययन के अनुसार, जिन कंपनियों ने एक घंटे के अंदर संपर्क किया, उनके लीड से सही बातचीत तक पहुँचने की संभावना एक घंटा और रुकने वालों से करीब सात गुना थी। "
        : "A study in Harvard Business Review found that companies that contacted an online lead within an hour were nearly seven times as likely to have a meaningful conversation with a decision maker as those that waited even an hour longer. "}
      <a href={STUDY} target="_blank" rel="noopener">
        {hi ? "अध्ययन देखें" : "See the study"}
      </a>
    </p>
  );
}

// What goes wrong without a CRM, and what changes with one. It covers the particle canvas, like the prices do.
export default function Why({ item, hi }) {
  const t = (a, b) => (hi ? b : a);
  return (
    <section className="why" id="why" aria-labelledby="why-title">
      <h2 id="why-title">
        {t(
          <>
            Why {item.who} <i>need a CRM</i>
          </>,
          <>
            {item.who} को <i>CRM क्यों चाहिए?</i>
          </>,
        )}
      </h2>
      <p className="why-cost">{item.cost}</p>
      <ul className="why-pairs">
        {item.pairs.map(([without, fixed]) => (
          <li key={without}>
            <p className="why-bad">
              <b>{t("Without a CRM", "CRM के बिना")}</b>
              {without}
            </p>
            <p className="why-good">
              <b>{t("With TAG CRM", "TAG CRM के साथ")}</b>
              {fixed}
            </p>
          </li>
        ))}
      </ul>
      <Study hi={hi} />
      {APP_URL && (
        <a className="gold" href={signupUrl(item.key, hi)}>
          {t("Try it free for 5 days", "5 दिन मुफ़्त आज़माएँ")}
        </a>
      )}
    </section>
  );
}

// Plain links between similar businesses, for visitors and for search engines.
export function Related({ item, hi }) {
  const t = (a, b) => (hi ? b : a);
  const all = hi ? hn : en,
    group = groupOf(item.key);
  return (
    <div
      role="navigation"
      className="related"
      aria-label={t("CRM for other businesses", "दूसरे बिज़नेस के लिए CRM")}
    >
      <h2>{t("CRM for other businesses", "दूसरे बिज़नेस के लिए CRM")}</h2>
      <div>
        {group[2]
          .filter((key) => key !== item.key)
          .map((key) => all.find((i) => i.key === key))
          .map((i) => (
            <a key={i.key} href={i.path}>
              {i.heading}
            </a>
          ))}
        <a href={guidePath(hi)}>
          {t("Why every business needs a CRM", "हर बिज़नेस को CRM क्यों चाहिए")}
        </a>
      </div>
    </div>
  );
}
