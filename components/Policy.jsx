import Head from "next/head";
import { useEffect } from "react";
import Brand from "./Brand";
import Footer from "./Footer";
import { bindGlass } from "./glass";
import { ORIGIN, SUPPORT } from "../config";
import { business, missing } from "../business.mjs";

// A business detail, or a marked gap until it's filled in (business.mjs).
export function Fact({ name, label }) {
  return business[name] || <mark>[To add: {label}]</mark>;
}
export const Mail = () => <a href={"mailto:" + SUPPORT}>{SUPPORT}</a>;

const pages = [
  ["privacy", "Privacy"],
  ["terms", "Terms"],
  ["refund", "Refunds"],
  ["contact", "Contact"],
];

export default function Policy({ path, title, description, children }) {
  useEffect(() => bindGlass(), []);
  return (
    <>
      <Head>
        <title>{title + " | TAG CRM"}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={description} />
        <meta
          name="robots"
          content={missing.length ? "noindex" : "index,follow"}
        />
        <link rel="canonical" href={ORIGIN + "/" + path} />
      </Head>
      <div className="policy-sheet">
        <header className="policy-head">
          <Brand placement="policy" href="/" />
          <nav aria-label="Policies">
            {pages.map(([p, name]) => (
              <a
                key={p}
                href={"/" + p}
                aria-current={p === path ? "page" : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
        </header>
        <main className="policy">
          <h1>{title}</h1>
          <p className="policy-date">Last updated: {business.updated}</p>
          {children}
        </main>
      </div>
      <Footer />
    </>
  );
}
