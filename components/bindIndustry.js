import { plans, money, teamBill } from "../pricing.mjs";

const $ = (selector) => document.querySelector(selector);
function bindWalkthrough() {
  const forward = $("#advance");
  if (!forward) return;
  const moments = [...document.querySelectorAll(".moment")];
  const bars = [...document.querySelectorAll(".progress b")];
  const prev = $("#previous"),
    label = forward.querySelector("span");
  const next = label.textContent;
  let step = 0;
  function show(index) {
    step = index;
    moments.forEach((el, i) => (el.hidden = i !== step));
    bars.forEach((el, i) => el.classList.toggle("lit", i <= step));
    prev.disabled = step === 0;
    label.textContent =
      step === moments.length - 1 ? forward.dataset.restart : next;
  }
  prev.onclick = () => show(Math.max(0, step - 1));
  forward.onclick = () => show((step + 1) % moments.length);
}

export function bindIndustry(hi) {
  bindWalkthrough();
  const t = (en, hn) => (hi ? hn : en);
  const form = $("#contact"),
    dialog = form.closest("dialog");
  const size = form.elements.namedItem("size");
  const estimate = $("#estimate");
  const status = $("#formStatus"),
    send = $("#sendRequest");
  let selected = "",
    period = "month";
  function say(message, bad = false) {
    status.textContent = message;
    status.hidden = !message;
    status.dataset.bad = bad;
  }
  function refreshTotal() {
    const n = Number(size.value);
    const bill =
      selected === "Team" && size.validity.valid && n >= plans.minUsers
        ? teamBill(n, period)
        : null;
    const amount =
      selected === "Calling"
        ? money(
            period === "year" ? plans.yearly.calling * 12 : plans.calling,
          )
        : bill
          ? money(bill.total)
          : "";
    const discount = bill?.saving
      ? t(
          " · " + plans.percentOff + "% off applied",
          " · " + plans.percentOff + "% छूट शामिल",
        )
      : "";
    estimate.textContent = amount
      ? amount +
        (period === "year"
          ? t(" / year", " / साल")
          : t(" / 28 days", " / 28 दिन")) +
        discount
      : "";
    estimate.hidden = !amount;
  }
  size.oninput = refreshTotal;
  document.querySelectorAll("[data-contact]").forEach((btn) => {
    btn.onclick = () => {
      selected = btn.dataset.plan || "";
      period = btn.dataset.period || "month";
      say("");
      send.hidden = false;
      size.min = selected === "Team" ? plans.minUsers : 1;
      if (selected === "Team") size.max = plans.maxUsers;
      else size.removeAttribute("max");
      size.readOnly = selected === "Calling";
      size.value = btn.dataset.users || "1";
      const expert = btn.dataset.expert !== undefined;
      const day = (n) =>
        new Date(Date.now() + n * 864e5).toLocaleDateString("en-CA");
      $("#booking").hidden = !expert;
      for (const el of $("#booking").querySelectorAll("input,select,textarea"))
        el.disabled = !expert;
      form.elements.namedItem("day").min = day(1);
      form.elements.namedItem("day").max = day(60);
      $("#sizeField").hidden = expert && !selected;
      $("#subject").textContent = btn.dataset.subject
        ? btn.dataset.subject
        : selected === "Premium"
          ? t("Schedule an appointment", "अपॉइंटमेंट लें")
          : selected
            ? t(selected + " plan enquiry", selected + " प्लान का अनुरोध")
            : btn.textContent.trim();
      dialog.dataset.tone = btn.closest("#pricing") ? "end" : "middle";
      refreshTotal();
      dialog.showModal();
    };
  });
  $("#close").onclick = () => dialog.close();
  // Sends the request to our own CRM: a "Website form" lead source, or the appointment address, which emails us.
  async function sendLead(data) {
    send.disabled = true;
    say(t("Sending…", "भेज रहे हैं…"));
    try {
      // The site opens with and without "www"; the CRM only takes requests from the address the visitor is on.
      const bare = (host) => host.replace(/^www\./, "");
      const target = new URL(form.dataset.leadUrl, location.href);
      if (bare(target.host) === bare(location.host)) target.host = location.host;
      const response = await fetch(target, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          service:
            selected === "Premium" ? "Premium plan" : $("#subject").textContent,
          industry: form.dataset.sector,
          size: $("#sizeField").hidden ? "" : data.get("size"),
          estimate: estimate.textContent,
          region: data.get("region"),
          day: data.get("day") || "",
          time: data.get("time") || "",
          message: data.get("message") || "",
          page: location.origin + location.pathname,
          consent: data.get("consent") === "on",
          _hp: data.get("_hp"),
        }),
      });
      const answer = await response.json().catch(() => ({}));
      if (!response.ok || !answer.ok) {
        const wrong = response.status === 422;
        throw new Error(
          wrong
            ? t("Check the mobile number and day.", "मोबाइल नंबर और दिन जाँचें।")
            : response.status === 429
              ? t(
                  "Too many tries. Please email us instead.",
                  "बहुत बार कोशिश हुई। हमें ईमेल करें।",
                )
              : "",
        );
      }
      form.reset();
      send.hidden = true;
      say(
        t(
          "Thank you. We’ll call you back soon.",
          "धन्यवाद। हम जल्द ही आपको कॉल करेंगे।",
        ),
      );
    } catch (error) {
      const known = error instanceof TypeError ? "" : error.message;
      say(
        known ||
          t(
            "That didn’t go through. Please try again or email us.",
            "अनुरोध नहीं गया। फिर कोशिश करें या हमें ईमेल करें।",
          ),
        true,
      );
    }
    send.disabled = false;
  }
  form.onsubmit = (event) => {
    event.preventDefault();
    const data = new FormData(form);
    if (form.dataset.leadUrl) return void sendLead(data);
    const subject = [
      "TAG CRM",
      $(".sector-name").textContent,
      $("#subject").textContent,
    ].join(" — ");
    const body = [
      selected ? "Plan: " + selected : "",
      "Name: " + data.get("name"),
      "Mobile: " + data.get("phone"),
      "Work email: " + data.get("email"),
      "Team size: " + data.get("size"),
      estimate.textContent,
      data.get("day")
        ? "Appointment: " + data.get("day") + ", " + data.get("time")
        : "",
      data.get("message") ? "Needs: " + data.get("message") : "",
      data.get("region") ? "Country / currency: " + data.get("region") : "",
    ]
      .filter(Boolean)
      .join("\n");
    location.href =
      "mailto:" +
      form.dataset.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);
  };
}
