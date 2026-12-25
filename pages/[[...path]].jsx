import Head from "next/head";
import { useEffect, useState, useLayoutEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { useRouter } from "next/router";
import { bindGlass } from "../components/glass";
import { createParticles } from "../components/particles";
import { bindIndustry } from "../components/bindIndustry";
import { startFlight } from "../components/flight";
import IndustryGate from "../components/IndustryGate";
import Pricing from "../components/Pricing";
import { questions } from "../components/Workflow";
import { plans, money, pricingPath } from "../pricing.mjs";
import Industry, {
  IndustryHeader,
  IndustryFooter,
} from "../components/Industry";
import en from "../content/en-industries.json";
import hi from "../content/hi-industries.json";
import homeEn from "../content/en-home.json";
import homeHi from "../content/hi-home.json";
import { SUPPORT, ORIGIN } from "../config";

const industries = [...en, ...hi];
const prices = industries.map((i) => ({
  ...i,
  pricing: true,
  overview: i.path,
  path: pricingPath(i.path),
}));
const items = [...industries, ...prices];
function destination(item, pricing) {
  const path = item.overview || item.path;
  return pricing
    ? prices.find((p) => p.overview === path)
    : industries.find((i) => i.path === path);
}
export function getStaticPaths() {
  const paths = [[], ["hi"], ...items.map((i) => i.path.slice(1).split("/"))];
  return {
    paths: paths.map((path) => ({ params: { path } })),
    fallback: false,
  };
}
export function getStaticProps({ params }) {
  const parts = params.path || [];
  const lang = parts[0] === "hi" ? "hi" : "en";
  const item = items.find((i) => i.path === "/" + parts.join("/")) || null;
  return { props: { item, lang } };
}
function metadata(item, lang) {
  const home = lang === "en" ? homeEn : homeHi;
  const hindi = lang === "hi";
  const title = item
    ? (item.pricing
        ? item.heading + (hindi ? " के प्लान और कीमतें" : " Pricing")
        : item.title) + " | TAG CRM"
    : home.title;
  const description = item?.pricing
    ? hindi
      ? item.heading +
        " के प्लान देखें। Calling " +
        money(plans.calling) +
        " (28 दिन), Team " +
        money(plans.team) +
        " प्रति यूज़र (28 दिन) और Business की कस्टम कीमत। " +
        plans.discountAt +
        " या अधिक यूज़र पर " +
        plans.percentOff +
        "% छूट।"
      : "Compare " +
        item.heading +
        " plans. Calling costs " +
        money(plans.calling) +
        " for 28 days. Team costs " +
        money(plans.team) +
        " per user for 28 days, with " +
        plans.percentOff +
        "% off for " +
        plans.discountAt +
        "+ users. Get a custom Business quote."
    : item
      ? item.description
      : home.description;
  const path = item?.path || (lang === "hi" ? "/hi/" : "/");
  const url = ORIGIN + path;
  const org = {
    "@type": "Organization",
    "@id": ORIGIN + "/#org",
    name: "TaskAura Global",
    url: ORIGIN + "/",
    logo: ORIGIN + "/taskaura-global.webp",
    brand: { "@type": "Brand", "@id": ORIGIN + "/#brand", name: "TAG CRM" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SUPPORT,
    },
  };
  const site = {
    "@type": "WebSite",
    "@id": ORIGIN + "/#website",
    name: "TAG CRM",
    url: ORIGIN + "/",
    inLanguage: ["en", "hi"],
    publisher: { "@id": org["@id"] },
  };
  const page = {
    "@type": "WebPage",
    "@id": url + "#webpage",
    name: title,
    url,
    description,
    inLanguage: lang,
    isPartOf: { "@id": site["@id"] },
    publisher: site.publisher,
    about: { "@id": org.brand["@id"] },
  };
  const extra = item
    ? [
        {
          "@type": "BreadcrumbList",
          "@id": url + "#breadcrumb",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "TAG CRM",
              item: ORIGIN + (lang === "hi" ? "/hi/" : "/"),
            },
            {
              "@type": "ListItem",
              position: 2,
              name: item.heading,
              item: ORIGIN + (item.overview || item.path),
            },
            ...(item.pricing
              ? [
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: hindi ? "कीमतें" : "Pricing",
                    item: url,
                  },
                ]
              : []),
          ],
        },
      ]
    : [];
  if (item) page.breadcrumb = { "@id": extra[0]["@id"] };
  if (item && !item.pricing)
    extra.push(
      {
        "@type": "SoftwareApplication",
        "@id": url + "#app",
        name: "TAG CRM",
        description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android",
        url,
        offers: ["calling", "team"].map((plan) => ({
          "@type": "Offer",
          name: plan === "calling" ? "Calling" : "Team",
          price: plans[plan],
          priceCurrency: "INR",
        })),
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        inLanguage: lang,
        mainEntity: questions(item, hindi).map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    );
  const schema = {
    "@context": "https://schema.org",
    "@graph": [org, site, page, ...extra],
  };
  return { title, description, url, schema };
}

// The static URLs still render their own metadata and page content. Once the
// site is open, every translation and sector is local to this page bundle.
const useBrowserLayout =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function setLayout(item) {
  const root = document.documentElement;
  root.dataset.page = item ? "industry" : "home";
  if (item) {
    root.dataset.sector = item.key;
    root.dataset.admitted = "true";
    document.body.id = "top";
  } else {
    delete root.dataset.sector;
    delete root.dataset.admitted;
    document.body.removeAttribute("id");
  }
  document.body.classList.toggle("industry", !!item);
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    getComputedStyle(root)
      .getPropertyValue(item ? "--middle0" : "--entry0")
      .trim(),
  );
}

function confirmSelection(item) {
  try {
    if (item) sessionStorage.setItem("tag-industry", item.key);
    else sessionStorage.removeItem("tag-industry");
  } catch {
    /* Private browsing can still use the in-memory scene. */
  }
}

function urlFor(item, lang) {
  const path = item?.path || (lang === "hi" ? "/hi/" : "/");
  const url = new URL(path, location.origin);
  const theme = document.documentElement.dataset.theme;
  if (theme) url.searchParams.set("theme", theme);
  if (!item) url.hash = "industryGate";
  return url;
}

function isChooserPath(lang) {
  const path = location.pathname
    .replace(/(\/index)?\.html$/, "")
    .replace(/\/$/, "");
  return path === (lang === "hi" ? "/hi" : "");
}

export default function Page({ item: requested, lang }) {
  const [item, setItem] = useState(requested);
  const [paused, setPaused] = useState(false);
  useEffect(() => bindGlass(paused), [paused]);
  const [returning, setReturning] = useState(false);
  const [leavingGate, setLeavingGate] = useState(false);
  const scene = useRef(null),
    flight = useRef(null),
    current = useRef(requested);
  const router = useRouter();
  const canonicalItem = item || (returning ? null : requested);
  const { title, description, url, schema } = metadata(canonicalItem, lang);
  const hindi = lang === "hi";

  useBrowserLayout(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const motionChanged = () => setPaused(motion.matches);
    motionChanged();
    motion.addEventListener("change", motionChanged);
    const prev = history.scrollRestoration;
    history.scrollRestoration = "manual";
    scene.current = createParticles();
    const initial = current.current;
    history.replaceState(
      {
        ...history.state,
        tagScene: true,
        tagIndustry: initial?.key || null,
        tagPricing: !!initial?.pricing,
      },
      "",
      location.href,
    );
    // Native back/forward must use the same canvas, including history entries
    // initially created by Next on a direct visit.
    router.beforePopState((state) => !state.tagScene && !isChooserPath(lang));
    return () => {
      flight.current?.cancel();
      scene.current.dispose();
      motion.removeEventListener("change", motionChanged);
      history.scrollRestoration = prev;
      router.beforePopState(() => true);
    };
  }, []);

  useBrowserLayout(() => {
    if (current.current !== item) return;
    setLayout(item);
    confirmSelection(item);
    if (item) bindIndustry(hindi);
    scene.current.connect();
  }, [item]);
  useBrowserLayout(() => {
    scene.current.setMotion(!paused);
  }, [paused]);

  function navigate(next, pop = false) {
    if (flight.current) {
      if (!pop) return;
      flight.current.cancel();
      flight.current = null;
    }
    if (
      next &&
      current.current?.key === next.key &&
      !!next.pricing !== !!current.current.pricing
    ) {
      // Open a plan comparison without remounting the 3D scene. Preserve
      // the scroll position when returning from the industry pricing link.
      if (!pop) {
        history.replaceState(
          {
            ...history.state,
            tagScene: true,
            tagIndustry: next.key,
            tagPricing: !!current.current.pricing,
            tagOffset: window.scrollY,
          },
          "",
          location.href,
        );
        history.pushState(
          {
            tagScene: true,
            tagIndustry: next.key,
            tagPricing: !!next.pricing,
            fromOverview: !!next.pricing,
          },
          "",
          urlFor(next, lang),
        );
      }
      const offset = pop ? history.state?.tagOffset || 0 : 0;
      document.querySelector("dialog[open]")?.close();
      current.current = next;
      flushSync(() => {
        setItem(next);
        setReturning(false);
        setLeavingGate(false);
      });
      window.scrollTo({ top: offset, behavior: "instant" });
      scene.current.settle();
      const focus = document.querySelector(
        offset > 0 ? "#pricing [data-plans]" : "main h1",
      );
      focus?.focus({ preventScroll: true });
      if (!paused && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
        const panel = document.querySelector(
          next.pricing ? ".pricing-layout" : ".hero",
        );
        panel?.animate?.(
          [
            { opacity: 0.18, transform: "translateY(10px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 320, easing: "ease-out" },
        );
      }
      return;
    }
    if (next?.path === current.current?.path) {
      if (!next) window.dispatchEvent(new Event("show-industries"));
      return;
    }
    const back = !next;
    const transition = startFlight({
      back,
      paused,
      commit(keepGate = false) {
        if (!pop) {
          const url = urlFor(next, lang);
          // Next can replace the first history state while it hydrates query
          // parameters. Mark the current entry again immediately before leaving.
          history.replaceState(
            {
              ...history.state,
              tagScene: true,
              tagIndustry: current.current?.key || null,
              tagPricing: !!current.current?.pricing,
            },
            "",
            location.href,
          );
          history.pushState(
            {
              tagScene: true,
              tagIndustry: next?.key || null,
              tagPricing: !!next?.pricing,
            },
            "",
            url,
          );
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        current.current = next;
        flushSync(() => {
          setLeavingGate(keepGate);
          setReturning(back);
          setItem(next);
        });
      },
      finish() {
        scene.current.settle();
        setLeavingGate(false);
        flight.current = null;
        if (back) window.dispatchEvent(new Event("show-industries"));
        else document.querySelector("main h1")?.focus({ preventScroll: true });
      },
    });
    flight.current = transition;
    transition.run().catch(() => {
      transition.cancel();
      setLeavingGate(false);
      flight.current = null;
      // A browser without a working animation API still has a direct route.
      if (current.current !== next) {
        confirmSelection(next);
        location.assign(urlFor(next, lang));
      } else if (back) window.dispatchEvent(new Event("show-industries"));
    });
  }
  useEffect(() => {
    function restore(e) {
      if (!e.state?.tagScene && !isChooserPath(lang)) return;
      const key = e.state?.tagIndustry;
      const next = key ? (hindi ? hi : en).find((s) => s.key === key) : null;
      navigate(
        next && e.state.tagPricing ? destination(next, true) : next || null,
        true,
      );
    }
    function revisit(e) {
      if (!e.persisted) return;
      if (!current.current) {
        window.dispatchEvent(new Event("show-industries"));
        return;
      }
      try {
        if (sessionStorage.getItem("tag-industry") !== current.current.key)
          navigate(null, true);
      } catch {}
    }
    function follow(e) {
      if (
        e.defaultPrevented ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey ||
        e.button !== 0
      )
        return;
      const link = e.target.closest("a");
      if (!link) return;
      if (current.current && link.matches("[data-plans],[data-overview]")) {
        e.preventDefault();
        if (link.hasAttribute("data-overview") && history.state?.fromOverview)
          history.back();
        else
          navigate(
            destination(current.current, link.hasAttribute("data-plans")),
          );
      } else if (
        link.matches('.back,[data-industries],[data-brand="industry"]')
      ) {
        e.preventDefault();
        navigate(null);
      } else if (
        current.current &&
        ["#why", "#benefits"].includes(link.getAttribute("href"))
      ) {
        e.preventDefault();
        document
          .getElementById(link.getAttribute("href").slice(1))
          ?.scrollIntoView({ behavior: paused ? "instant" : "smooth" });
      }
    }
    document.addEventListener("click", follow);
    window.addEventListener("popstate", restore);
    window.addEventListener("pageshow", revisit);
    return () => {
      document.removeEventListener("click", follow);
      window.removeEventListener("popstate", restore);
      window.removeEventListener("pageshow", revisit);
    };
  }, [paused, lang]);

  const english = ORIGIN + (canonicalItem?.path.replace(/^\/hi\//, "/") || "/");
  const image = ORIGIN + "/tag-crm-" + lang + ".webp";
  const imageAlt =
    lang === "hi"
      ? "TAG CRM और सुनहरे कणों से बना गोला"
      : "TAG CRM calling software with a gold particle sphere";

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        {/* The price pages say the same for every business, so only the main pages go to search engines. */}
        <meta
          name="robots"
          content={
            canonicalItem?.pricing
              ? "noindex,follow"
              : "index,follow,max-image-preview:large"
          }
        />
        <link rel="canonical" href={url} />
        <link rel="alternate" hrefLang="en" href={english} />
        <link
          rel="alternate"
          hrefLang="hi"
          href={ORIGIN + "/hi" + english.slice(ORIGIN.length)}
        />
        <link rel="alternate" hrefLang="x-default" href={english} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="TAG CRM" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
        <meta property="og:image:alt" content={imageAlt} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <meta name="twitter:image:alt" content={imageAlt} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </Head>
      {item && <IndustryHeader item={item} hi={hindi} />}
      <main
        key="shared-scene"
        id={item ? undefined : "industryGate"}
        className={
          item?.pricing ? "price-page" : item ? "journey" : "chooser story"
        }
      >
        <div className="gate-colour" aria-hidden="true" />
        <div
          className={
            item?.pricing
              ? "price-motion"
              : item
                ? "motion-track"
                : "gate-track"
          }
          aria-hidden="true"
        >
          <div className="stage">
            <div className="orb">
              <div className="orbit-trace" />
              <canvas id="field" />
            </div>
            <div className="flight-shade" />
          </div>
        </div>
        {(!item || leavingGate) && (
          <div
            className={item ? "chooser story gate-exit" : "gate-layer"}
            id={item ? "industryGate" : undefined}
            inert={item ? true : undefined}
          >
            <IndustryGate
              hi={hindi}
              suggested={returning ? undefined : requested?.key}
              onEnter={(choice) =>
                navigate(
                  requested?.pricing &&
                    !returning &&
                    choice.key === requested.key
                    ? destination(choice, true)
                    : choice,
                )
              }
              returning={returning}
              paused={paused}
              onMotion={setPaused}
            />
          </div>
        )}
        {item?.pricing ? (
          <Pricing key={item.path} item={item} hi={hindi} />
        ) : (
          item && <Industry key={item.key} item={item} hi={hindi} />
        )}
      </main>
      {item && (
        <IndustryFooter
          key={item.path}
          hi={hindi}
          item={item}
          paused={paused}
          onMotion={setPaused}
        />
      )}
    </>
  );
}
