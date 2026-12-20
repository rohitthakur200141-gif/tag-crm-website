import styles from "./Brand.module.css";

// Keep the supplied company logo intact. The separate CRM lettering scales
// with it, so neither wordmark depends on fonts installed on the device.
export default function Brand({ href, placement = "header" }) {
  const Element = href ? "a" : "span";
  return (
    <Element className={styles.lockup} data-brand={placement} href={href}>
      <img
        className={styles.company}
        src="/taskaura-global.webp"
        width="650"
        height="386"
        alt="TAG — TaskAura Global"
        loading={placement === "footer" ? "lazy" : "eager"}
      />
      <span aria-hidden="true" className={styles.divider} />
      <img
        className={styles.letters}
        src="/crm-lettering.svg"
        alt="CRM"
        width="336"
        height="120"
      />
    </Element>
  );
}
