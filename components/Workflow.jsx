import { APP_URL, signupUrl } from "../config";

export default function Workflow({ item, hi, health }) {
  const t = (en, hn) => (hi ? hn : en);
  const property = item.key === "real-estate";
  const rows = [
    [
      t(
        property
          ? "Can I start with a spreadsheet of buyers?"
          : health
            ? "How do we handle missed booking calls?"
            : "How do I bring existing enquiries into TAG CRM?",
        property
          ? "क्या मैं खरीदारों की एक्सेल शीट से शुरू कर सकता हूँ?"
          : health
            ? "छूटी हुई बुकिंग कॉल कैसे संभालें?"
            : "पुरानी पूछताछ TAG CRM में कैसे जोड़ें?",
      ),
      health
        ? t(
            "Put missed appointment requests in the callback queue. Assign each request to a staff member and record when the caller wants to hear back. Keep clinical details out of the sales CRM.",
            "छूटी हुई अपॉइंटमेंट कॉल की सूची बनाएं। हर कॉल की ज़िम्मेदारी किसी एक व्यक्ति को दें और वापस कॉल करने का सही समय लिखें। मेडिकल जानकारी सेल्स CRM में न डालें।",
          )
        : t(
            "Paste phone numbers from Excel into the call queue. Check for duplicates, assign each enquiry and tap a number to open your phone’s dialler. Log the outcome after each call.",
            "एक्सेल से नंबर कॉपी कर कॉल सूची में डालें। दोहराए गए नंबर जाँचें, हर पूछताछ की ज़िम्मेदारी तय करें और नंबर पर टैप करके फ़ोन से कॉल करें। हर कॉल के बाद नतीजा दर्ज करें।",
          ),
    ],
    [
      t(
        property
          ? "What should an agent save about a buyer?"
          : "What goes into the call notes?",
        property
          ? "एजेंट को खरीदार की कौन सी जानकारी लिखनी चाहिए?"
          : "कॉल के नोट्स में क्या लिखें?",
      ),
      item.notes,
    ],
    [
      t(
        property
          ? "What happens after a site visit?"
          : "How do we follow up on time?",
        property ? "साइट विज़िट के बाद क्या करें?" : "फ़ॉलो-अप समय पर कैसे लें?",
      ),
      item.follow,
    ],
    [
      t(
        property
          ? "How can a manager spot stalled deals?"
          : "What should our team review each day?",
        property ? "मैनेजर अटकी हुई डील कैसे पहचानें?" : "टीम को रोज़ क्या देखना चाहिए?",
      ),
      item.review,
    ],
    [
      t(
        "Can I use it on my phone and laptop?",
        "क्या यह फ़ोन और लैपटॉप दोनों पर चलता है?",
      ),
      t(
        "Open TAG CRM in a browser on your laptop, iPhone or Android phone. On mobile, use your own SIM to call, then save the outcome and set a callback reminder. Give each colleague a separate login so the team can see who made the last call.",
        "लैपटॉप, iPhone या Android फ़ोन के ब्राउज़र में TAG CRM खोलें। मोबाइल पर अपने सिम से कॉल करें, नतीजा दर्ज करें और अगली कॉल का रिमाइंडर रखें। हर सदस्य की अलग लॉगिन से पता चलता है कि पिछली कॉल किसने की।",
      ),
    ],
  ];
  return (
    <section
      className="shell workflow chapter"
      id="workflow"
      data-signal="clock"
    >
      <div className="shape-band" data-shape="3" aria-hidden="true">
        <canvas />
      </div>
      <div className="chapter-copy">
        <div>
          <div className="label">{item.heading}</div>
          <h2>
            {t(
              <>
                How it <i>works</i>
              </>,
              <>
                काम कैसे <i>करें?</i>
              </>,
            )}
          </h2>
          <ol>
            {item.stages.map((name, i) => (
              <li key={name}>
                <b>0{i + 1}</b>
                {name}
              </li>
            ))}
          </ol>
          {APP_URL && (
            <a className="gold" href={signupUrl(item.key, hi)}>
              {t("Start free trial", "फ़्री ट्रायल शुरू करें")}
            </a>
          )}
        </div>
        <div>
          {rows.map(([question, answer], i) => (
            <details key={question} open={i === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
