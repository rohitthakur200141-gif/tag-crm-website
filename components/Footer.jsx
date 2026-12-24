import { SUPPORT, APP_URL, loginUrl } from "../config";
import { guidePath } from "../content/groups.mjs";

// The same footer as taskauraglobal.com, with TAG CRM's own links. Styles: public/footer.css.
const COMPANY = "https://taskauraglobal.com";
const SOCIAL = [
  [
    "Instagram",
    "https://www.instagram.com/taskauraglobal/",
    <g key="i" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" strokeLinecap="round" />
    </g>,
  ],
  [
    "LinkedIn",
    "https://www.linkedin.com/company/taskaura-global/",
    <path
      key="l"
      d="M19 0H5a5 5 0 0 0-5 5v14a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5V5a5 5 0 0 0-5-5zM8 19H5V8h3v11zM6.5 6.7a1.8 1.8 0 1 1 0-3.5 1.8 1.8 0 0 1 0 3.5zM20 19h-3v-5.6c0-3.4-4-3.1-4 0V19h-3V8h3v1.8c1.4-2.6 7-2.8 7 2.4V19z"
    />,
  ],
  [
    "YouTube",
    "https://www.youtube.com/@taskauraglobal",
    <path
      key="y"
      d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4l6.3 3.6-6.3 3.6z"
    />,
  ],
];
const Line = ({ d }) => (
  <svg className="foot-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
);

export default function Footer({ item, hi, children }) {
  const t = (en, hn) => (hi ? hn : en);
  // On an industry page these jump down the page; from its pricing page they open the industry page.
  const base = item?.pricing ? item.overview : "";
  const explore = [
    ...(item
      ? [
          [t("How it helps", "फ़ायदे"), base + "#benefits"],
          [t("How it works", "कैसे काम करता है"), base + "#workflow"],
          [t("Pricing", "कीमतें"), "#pricing"],
        ]
      : []),
    [t("Why a CRM?", "CRM क्यों चाहिए?"), guidePath(hi)],
    [t("All industries", "सभी क्षेत्र"), t("/", "/hi/") + "#industryGate", true],
    ...(APP_URL ? [[t("Sign in", "साइन इन"), loginUrl(hi)]] : []),
    [t("Contact", "संपर्क"), "/contact"],
  ];
  const columns = [
    [t("Explore", "देखें"), explore],
    [
      t("More", "और जानकारी"),
      [
        ["TaskAura Global", COMPANY],
        [t("Privacy Policy", "प्राइवेसी पॉलिसी"), "/privacy"],
        [t("Terms & Conditions", "नियम और शर्तें"), "/terms"],
        [t("Refunds", "रिफ़ंड"), "/refund"],
      ],
    ],
    [
      t("What we do", "हमारा काम"),
      [
        [t("Technology", "टेक्नोलॉजी"), COMPANY + "/it-services"],
        [t("AI Automation", "AI ऑटोमेशन"), COMPANY + "/it-services#ai"],
        [t("Finance", "फ़ाइनेंस"), COMPANY + "/accounting"],
      ],
    ],
  ];
  return (
    <footer id="siteFooter">
      <div className="foot-inner">
        <div className="foot-grid">
          <div className="foot-brand">
            <a href={COMPANY}>
              <img
                src="/taskaura-global.webp"
                width="650"
                height="386"
                alt="TAG — TaskAura Global"
                loading="lazy"
              />
            </a>
            <p className="foot-headline">
              {t("Built for ", "")}
              <span>{t("What’s Next.", "आने वाले कल के लिए।")}</span>
            </p>
            <p>
              {t(
                "Technology • AI Automation • Finance",
                "टेक्नोलॉजी • AI ऑटोमेशन • फ़ाइनेंस",
              )}
            </p>
            <div className="foot-social">
              {SOCIAL.map(([name, href, icon]) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    {icon}
                  </svg>
                </a>
              ))}
            </div>
            <p className="foot-small">
              {t(
                "Follow our journey. Real work. Real results.",
                "हमारे साथ जुड़ें। असली काम। असली नतीजे।",
              )}
            </p>
          </div>
          {columns.map(([title, links]) => (
            <div className="foot-links" key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([name, href, industries]) => (
                  <li key={name}>
                    <a
                      href={href}
                      data-industries={industries ? "" : undefined}
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="foot-find">
            <h2>{t("Find us", "हमसे मिलें")}</h2>
            <div>
              <Line d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
              <p>
                <b>{t("Satellite offices", "अन्य कार्यालय")}</b>
                {t(
                  "New Zealand • US • Canada • Australia • UK • Denmark",
                  "न्यूज़ीलैंड • अमेरिका • कनाडा • ऑस्ट्रेलिया • यूके • डेनमार्क",
                )}
              </p>
            </div>
            <div>
              <Line d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6" />
              <a href={"mailto:" + SUPPORT}>{SUPPORT}</a>
            </div>
            <div>
              <Line d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" />
              <p>
                <i>
                  {t(
                    "Delivering growth beyond boundaries.",
                    "सीमाओं से आगे, आपकी तरक्की।",
                  )}
                </i>
              </p>
            </div>
          </div>
        </div>
        <div className="foot-end">
          <span>© 2026 TaskAura Global</span>
          <p className="foot-banner" lang="en">
            <span>PUT AN</span> <span className="foot-aura">AURA</span>{" "}
            <span>BEHIND</span>
          </p>
          {children}
        </div>
      </div>
    </footer>
  );
}
