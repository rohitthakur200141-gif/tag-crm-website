import Head from "next/head";
import { useEffect } from "react";
import Brand from "./Brand";
import Footer from "./Footer";
import { bindGlass } from "./glass";
import { Study } from "./Why";
import { ORIGIN, APP_URL } from "../config";
import { plans, money } from "../pricing.mjs";
import { groups, guidePath } from "../content/groups.mjs";
import enItems from "../content/en-industries.json";
import hiItems from "../content/hi-industries.json";

const price = [
  money(plans.calling),
  money(plans.team),
  money(plans.yearly.calling),
];
const copy = {
  en: {
    title: "What Is a CRM? Why Every Business Needs One | TAG CRM",
    description:
      "What a CRM is, what your business loses without one, CRM vs Excel, and how to choose. With CRM pages for doctors, dentists, schools, real estate, small business and more.",
    h1: ["You paid for that customer.", "Then you forgot to call."],
    intro:
      "Most businesses don’t lose customers to a better competitor. They lose them to a missed call, a forgotten promise and a number written on the back of a bill. A CRM is how you stop that.",
    cta: "Try TAG CRM free for 5 days",
    pick: "Find your business",
    signs: [
      "Five signs you are losing customers right now",
      [
        "You can’t say how many people asked about your business last week.",
        "A customer says, “I called you, but nobody called back.”",
        "Two people from your team call the same customer, and another gets no call.",
        "When an employee leaves, their customers go quiet too.",
        "You spend more on ads each month, but sales stay the same.",
      ],
      "If two of these are true, more ads won’t help. You would be pouring water into a bucket with a hole.",
    ],
    what: [
      "What is a CRM?",
      "CRM stands for customer relationship management. In simple words, it is one list of everyone who has asked about your business: who they are, what they want, what was said, and when to call them next. The software reminds your team, so nothing depends on memory.",
    ],
    does: [
      "What a CRM does for your business",
      [
        [
          "Every enquiry gets an owner",
          "A new lead goes to one person. Nobody can say, “I thought you were calling.”",
        ],
        [
          "The next call is never forgotten",
          "Set a date once. The name comes back to the top of the list on that day.",
        ],
        [
          "Every call starts where the last one ended",
          "Notes stay with the customer, so they don’t have to explain everything again.",
        ],
        [
          "You see the truth about your team",
          "Who called, how many, and what happened, without asking anyone in the evening.",
        ],
        [
          "You learn which ads work",
          "See where your buyers come from, and stop paying for the source that brings only numbers.",
        ],
        [
          "Customers stay with the company",
          "An employee can leave. The history, the promises and the phone numbers don’t.",
        ],
      ],
    ],
    versus: [
      "CRM or Excel: which one do you need?",
      ["", "Excel or a diary", "TAG CRM"],
      [
        ["Reminds you to call", "No", "Yes, on the day"],
        [
          "Shows the last conversation",
          "Only if someone typed it",
          "Yes, with each call",
        ],
        ["Shares new leads in the team", "By hand", "By itself, in turn"],
        [
          "Works from a phone while calling",
          "Difficult",
          "Tap to call, then save",
        ],
        ["Shows who is not following up", "No", "Yes, by person"],
        [
          "Price",
          "Free, plus every sale you forget",
          "From " + price[2] + " a month",
        ],
      ],
      "Excel is fine when you have ten customers. The trouble starts when you have a hundred and still believe you will remember.",
    ],
    fast: ["Why speed decides the sale"],
    choose: [
      "How to choose a CRM",
      [
        "Will your team open it every day? A simple CRM that is used beats a big one that is not.",
        "Does it work well on a phone? That is where the calls happen.",
        "Is the full price clear, in rupees, for each person?",
        "Can you bring in your Excel list on the first day?",
        "Can you try it with your own customers before you pay?",
      ],
    ],
    not: [
      "When you don’t need a CRM",
      "If every sale is finished at the counter in two minutes, or you have only a handful of regular customers, a notebook is enough. A CRM pays off when people ask first and buy later.",
    ],
    all: "CRM for every business",
    faqTitle: "Questions people ask about CRM",
    faq: [
      [
        "How much does a CRM cost in India?",
        "Prices vary a lot. TAG CRM costs " +
          price[0] +
          " for 28 days for one person, or " +
          price[1] +
          " per person for 28 days for a team. Paying yearly is cheaper. The first 5 days are free" +
          (plans.autopay
            ? ", with auto-pay you can cancel anytime."
            : " and need no card."),
      ],
      [
        "Is there a free CRM for small business?",
        "Some companies offer free plans, usually with limits on users or features. TAG CRM is not free, but you can use every Team feature free for 5 days and then decide.",
      ],
      [
        "Is a CRM difficult to learn?",
        "It shouldn’t be. In TAG CRM your team opens a list, taps a name to call, and saves what happened. If someone can use WhatsApp, they can learn this.",
      ],
      [
        "Can I move my customers from Excel to a CRM?",
        "Yes. Upload your Excel or CSV file and your customers become a call list. You don’t have to type them again.",
      ],
      [
        "Which is the best CRM for small business?",
        "The one your team really uses. Make a short list, try each one with twenty real customers, and see which one still gets opened on the fifth day.",
      ],
      [
        "Do I need a computer to use a CRM?",
        "No. TAG CRM opens in the browser of an iPhone or Android phone, and calls go through your own SIM. A laptop helps for reports.",
      ],
    ],
    end: [
      "Somebody is waiting for your call.",
      "Find out who. It takes a few minutes to start.",
    ],
  },
  hi: {
    title: "CRM क्या है और हर बिज़नेस को क्यों चाहिए? | TAG CRM",
    description:
      "CRM क्या है, उसके बिना आपका कितना नुकसान होता है, CRM और Excel में फ़र्क और सही CRM कैसे चुनें। डॉक्टर, डेंटिस्ट, स्कूल, रियल एस्टेट और छोटे बिज़नेस के लिए।",
    h1: ["ग्राहक लाने में पैसा लगा।", "फिर आप कॉल करना भूल गए।"],
    intro:
      "ज़्यादातर बिज़नेस बेहतर प्रतियोगी से नहीं हारते। वे छूटी कॉल, भूले हुए वादे और बिल के पीछे लिखे नंबर से हारते हैं। CRM इसी को रोकता है।",
    cta: "TAG CRM 5 दिन मुफ़्त आज़माएँ",
    pick: "अपना बिज़नेस चुनें",
    signs: [
      "पाँच संकेत कि आप अभी ग्राहक खो रहे हैं",
      [
        "आप नहीं बता सकते कि पिछले हफ़्ते कितने लोगों ने पूछताछ की।",
        "ग्राहक कहता है, “मैंने कॉल किया था, आपका जवाब नहीं आया।”",
        "एक ग्राहक को दो लोग कॉल करते हैं और दूसरे को कोई नहीं।",
        "कर्मचारी जाता है, तो उसके ग्राहक भी चुप हो जाते हैं।",
        "हर महीने विज्ञापन का खर्च बढ़ता है, पर बिक्री वही रहती है।",
      ],
      "इनमें से दो बातें भी सही हैं, तो और विज्ञापन से फ़ायदा नहीं होगा। यह छेद वाली बाल्टी में पानी डालने जैसा है।",
    ],
    what: [
      "CRM क्या है?",
      "CRM का मतलब है कस्टमर रिलेशनशिप मैनेजमेंट। आसान शब्दों में, यह उन सभी लोगों की एक सूची है जिन्होंने आपके बिज़नेस के बारे में पूछा: वे कौन हैं, क्या चाहते हैं, क्या बात हुई और अगली कॉल कब करनी है। सॉफ़्टवेयर याद दिलाता है, इसलिए कुछ भी याददाश्त पर नहीं रहता।",
    ],
    does: [
      "CRM आपके बिज़नेस के लिए क्या करता है",
      [
        [
          "हर पूछताछ का एक ज़िम्मेदार",
          "नई लीड एक व्यक्ति को मिलती है। कोई नहीं कह सकता कि मुझे लगा आप कॉल करेंगे।",
        ],
        [
          "अगली कॉल कभी नहीं भूलते",
          "एक बार तारीख रखें। उस दिन नाम सूची में सबसे ऊपर आता है।",
        ],
        [
          "बात वहीं से शुरू होती है",
          "नोट्स ग्राहक के साथ रहते हैं। उसे सब कुछ दोबारा नहीं बताना पड़ता।",
        ],
        ["टीम का सच दिखता है", "किसने, कितनी कॉल कीं और क्या हुआ, बिना किसी से पूछे।"],
        [
          "कौन सा विज्ञापन काम करता है",
          "देखें कि खरीदार कहाँ से आते हैं और बेकार जगह पैसा लगाना बंद करें।",
        ],
        [
          "ग्राहक कंपनी के पास रहते हैं",
          "कर्मचारी जा सकता है। हिस्ट्री, वादे और नंबर नहीं जाते।",
        ],
      ],
    ],
    versus: [
      "CRM या Excel: आपको क्या चाहिए?",
      ["", "Excel या डायरी", "TAG CRM"],
      [
        ["कॉल की याद दिलाता है", "नहीं", "हाँ, उसी दिन"],
        ["पिछली बातचीत दिखाता है", "किसी ने लिखी हो तो", "हाँ, हर कॉल के साथ"],
        ["टीम में लीड बाँटता है", "हाथ से", "अपने आप, बारी से"],
        ["कॉल करते समय फ़ोन पर चलता है", "मुश्किल", "टैप करके कॉल, फिर सेव"],
        ["कौन फ़ॉलो-अप नहीं कर रहा", "नहीं दिखता", "हर व्यक्ति का दिखता है"],
        ["कीमत", "मुफ़्त, और हर भूली हुई बिक्री", price[2] + " प्रति माह से"],
      ],
      "दस ग्राहकों के लिए Excel ठीक है। परेशानी तब होती है जब ग्राहक सौ हों और आप सोचें कि सब याद रहेगा।",
    ],
    fast: ["जल्दी जवाब से ही बिक्री होती है"],
    choose: [
      "सही CRM कैसे चुनें",
      [
        "क्या टीम उसे रोज़ खोलेगी? इस्तेमाल होने वाला आसान CRM उस बड़े CRM से अच्छा है जो बंद पड़ा है।",
        "क्या वह फ़ोन पर अच्छा चलता है? कॉल वहीं से होती हैं।",
        "क्या हर व्यक्ति की पूरी कीमत रुपयों में साफ़ लिखी है?",
        "क्या पहले ही दिन अपनी Excel सूची ला सकते हैं?",
        "क्या पैसे देने से पहले अपने ग्राहकों के साथ आज़मा सकते हैं?",
      ],
    ],
    not: [
      "आपको CRM कब नहीं चाहिए",
      "अगर हर बिक्री काउंटर पर दो मिनट में हो जाती है या गिने-चुने ग्राहक हैं, तो डायरी काफ़ी है। CRM वहाँ काम आता है जहाँ लोग पहले पूछते हैं और बाद में खरीदते हैं।",
    ],
    all: "हर बिज़नेस के लिए CRM",
    faqTitle: "CRM के बारे में लोग क्या पूछते हैं",
    faq: [
      [
        "भारत में CRM की कीमत कितनी है?",
        "कीमतें अलग-अलग होती हैं। TAG CRM एक व्यक्ति के लिए " +
          price[0] +
          " (28 दिन) और टीम के लिए " +
          price[1] +
          " प्रति व्यक्ति (28 दिन) है। सालाना भुगतान सस्ता है। पहले 5 दिन मुफ़्त हैं, " +
          (plans.autopay ? "ऑटो-पे कभी भी कैंसल कर सकते हैं।" : "कार्ड नहीं चाहिए।"),
      ],
      [
        "क्या छोटे बिज़नेस के लिए मुफ़्त CRM है?",
        "कुछ कंपनियाँ मुफ़्त प्लान देती हैं, अक्सर यूज़र या फ़ीचर की सीमा के साथ। TAG CRM मुफ़्त नहीं है, पर Team के सभी फ़ीचर 5 दिन मुफ़्त आज़मा सकते हैं।",
      ],
      [
        "क्या CRM सीखना मुश्किल है?",
        "नहीं होना चाहिए। TAG CRM में टीम सूची खोलती है, नाम पर टैप करके कॉल करती है और नतीजा सेव करती है। जो WhatsApp चला सकता है, वह यह भी सीख सकता है।",
      ],
      [
        "क्या Excel से ग्राहक CRM में ला सकते हैं?",
        "हाँ। Excel या CSV फ़ाइल अपलोड करें और ग्राहक कॉल सूची बन जाते हैं। दोबारा टाइप नहीं करना पड़ता।",
      ],
      [
        "छोटे बिज़नेस के लिए सबसे अच्छा CRM कौन सा है?",
        "जिसे आपकी टीम सच में इस्तेमाल करे। दो-तीन CRM चुनें, बीस असली ग्राहकों के साथ आज़माएँ और देखें कि पाँचवें दिन कौन सा खुलता है।",
      ],
      [
        "क्या CRM के लिए कंप्यूटर चाहिए?",
        "नहीं। TAG CRM iPhone या Android फ़ोन के ब्राउज़र में खुलता है और कॉल आपके सिम से होती है। रिपोर्ट के लिए लैपटॉप अच्छा रहता है।",
      ],
    ],
    end: [
      "कोई आपकी कॉल का इंतज़ार कर रहा है।",
      "देखें वह कौन है। शुरू करने में कुछ ही मिनट लगते हैं।",
    ],
  },
};

export default function Guide({ lang }) {
  useEffect(() => bindGlass(), []);
  const hi = lang === "hi",
    c = copy[lang],
    items = hi ? hiItems : enItems;
  const url = ORIGIN + guidePath(hi);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: c.title.replace(" | TAG CRM", ""),
        description: c.description,
        inLanguage: lang,
        mainEntityOfPage: url,
        image: ORIGIN + "/tag-crm-" + lang + ".webp",
        author: {
          "@type": "Organization",
          name: "TaskAura Global",
          url: ORIGIN + "/",
        },
        publisher: { "@id": ORIGIN + "/#org" },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
  const start = APP_URL ? APP_URL + "/signup?lang=" + lang : "#businesses";
  return (
    <>
      <Head>
        <title>{c.title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={c.description} />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="en" href={ORIGIN + guidePath(false)} />
        <link rel="alternate" hrefLang="hi" href={ORIGIN + guidePath(true)} />
        <link
          rel="alternate"
          hrefLang="x-default"
          href={ORIGIN + guidePath(false)}
        />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="TAG CRM" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={c.title} />
        <meta property="og:description" content={c.description} />
        <meta
          property="og:image"
          content={ORIGIN + "/tag-crm-" + lang + ".webp"}
        />
        <meta name="twitter:card" content="summary_large_image" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </Head>
      <header className="policy-head guide-head">
        <Brand placement="policy" href={hi ? "/hi/" : "/"} />
        <nav aria-label={hi ? "भाषा" : "Language"}>
          <a href={guidePath(!hi)} lang={hi ? "en" : "hi"}>
            {hi ? "English" : "हिन्दी"}
          </a>
        </nav>
      </header>
      <main className="policy guide">
        <h1>
          {c.h1[0]} <i>{c.h1[1]}</i>
        </h1>
        <p className="guide-intro">{c.intro}</p>
        <p className="guide-actions">
          <a className="guide-button" href={start}>
            {c.cta}
          </a>
          <a href="#businesses">{c.pick}</a>
        </p>

        <h2>{c.signs[0]}</h2>
        <ul className="guide-signs">
          {c.signs[1].map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>
          <b>{c.signs[2]}</b>
        </p>

        <h2>{c.what[0]}</h2>
        <p>{c.what[1]}</p>

        <h2>{c.does[0]}</h2>
        <div className="guide-cards">
          {c.does[1].map(([name, text]) => (
            <div key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>

        <h2>{c.versus[0]}</h2>
        <div className="guide-table">
          <table>
            <thead>
              <tr>
                {c.versus[1].map((h, i) => (
                  <th key={i} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.versus[2].map(([name, a, b]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{a}</td>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{c.versus[3]}</p>

        <h2>{c.fast[0]}</h2>
        <Study hi={hi} />

        <h2>{c.choose[0]}</h2>
        <ol>
          {c.choose[1].map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>

        <h2>{c.not[0]}</h2>
        <p>{c.not[1]}</p>

        <h2 id="businesses">{c.all}</h2>
        {groups.map(([en, hn, keys]) => (
          <div className="guide-group" key={en}>
            <h3>{hi ? hn : en}</h3>
            <div>
              {keys
                .map((key) => items.find((i) => i.key === key))
                .map((i) => (
                  <a key={i.key} href={i.path}>
                    {i.heading}
                  </a>
                ))}
            </div>
          </div>
        ))}

        <h2>{c.faqTitle}</h2>
        {c.faq.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}

        <div className="guide-end">
          <h2>{c.end[0]}</h2>
          <p>{c.end[1]}</p>
          <a className="guide-button" href={start}>
            {c.cta}
          </a>
        </div>
      </main>
      <Footer hi={hi} />
    </>
  );
}
