import styles from "./Brand.module.css";

// The whole logo is one picture, the same on every page and in the CRM: the
// supplied letters with a dark body and a shadow behind them, so they stand
// out on the pale pages. scripts/logo.html in the CRM project makes it.
export default function Brand({ href, placement = "header" }) {
  const Element = href ? "a" : "span";
  return (
    <Element className={styles.lockup} data-brand={placement} href={href}>
      <img
        src="/tag-crm-logo.webp"
        alt="TAG CRM — TaskAura Global"
        width="817"
        height="306"
        loading={placement === "footer" ? "lazy" : "eager"}
      />
    </Element>
  );
}
