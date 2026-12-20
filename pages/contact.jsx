import Policy, { Fact, Mail } from "../components/Policy";
import { business } from "../business.mjs";

export default function Contact() {
  return (
    <Policy
      path="contact"
      title="Contact us"
      description="Email, address and support hours for TAG CRM by TaskAura Global."
    >
      <dl>
        <dt>Business</dt>
        <dd>
          <Fact name="legalName" label="registered business name" />
        </dd>
        <dt>Email</dt>
        <dd>
          <Mail />
        </dd>
        {business.phone && (
          <>
            <dt>Phone and WhatsApp</dt>
            <dd>
              <a href={"tel:" + business.phone.replace(/[^+0-9]/g, "")}>
                {business.phone}
              </a>
            </dd>
          </>
        )}
        <dt>Address</dt>
        <dd>
          <Fact name="address" label="office address with PIN code" />
        </dd>
        <dt>Hours</dt>
        <dd>
          <Fact name="hours" label="support hours" />
        </dd>
      </dl>
      <p>
        Want to see TAG CRM for your business?{" "}
        <a href="/">Choose your industry</a> and ask for a demo.
      </p>
    </Policy>
  );
}
