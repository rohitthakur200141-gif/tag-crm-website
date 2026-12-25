import Policy, { Fact, Mail } from "../components/Policy";
import { plans, money } from "../pricing.mjs";

export default function Terms() {
  return (
    <Policy
      path="terms"
      title="Terms of service"
      description="The rules for using TAG CRM: accounts, plans, payment, fair use and responsibility."
    >
      <p>
        These terms are between you and{" "}
        <Fact name="legalName" label="registered business name" />, which runs TAG
        CRM. By creating an account you agree to them on behalf of your business.
      </p>
      <h2>Accounts</h2>
      <ul>
        <li>You must be 18 or older and give correct details.</li>
        <li>
          Each login is for one person. It works on one phone and one computer at
          a time. Changing to a new device needs a code sent to that person’s
          email, and is limited to three changes of each kind in 30 days.
        </li>
        <li>Don’t share passwords. You’re responsible for what your users do.</li>
      </ul>
      <h2>Free trial and plans</h2>
      <ul>
        <li>
          The trial lasts {plans.trialDays} days, includes the Team features and{" "}
          {plans.autopay
            ? "begins when you set up auto-pay. Nothing is charged for the trial. Your bank may take ₹1 to check the account, which is refunded."
            : "needs no card."}
        </li>
        <li>
          Calling is for one user at {money(plans.calling)} for {plans.days} days. Team is{" "}
          {money(plans.team)} per user for {plans.days} days, for {plans.minUsers} to{" "}
          {plans.maxUsers} users, with {plans.percentOff}% off for{" "}
          {plans.discountAt} or more users. Yearly prices are shown on the pricing
          section. The price shown is the full price: we don’t add GST at
          present. If that changes, we’ll tell you before your next payment.
        </li>
        <li>
          You pay in advance for {plans.days} days or a year.{" "}
          {plans.autopay
            ? "With auto-pay, the price you agreed to is taken after the trial and then every 28 days, until you cancel. We email you about 2 days before each payment, and you can cancel anytime in Plan & billing."
            : "Plans don’t renew or charge you by themselves."}
        </li>
        <li>
          When a trial or plan ends you can still see and download your leads, but
          calling and importing pause until you choose a plan.
        </li>
        <li>
          Premium features, automation, websites, apps, software and Meta ads
          aren’t part of Calling, Team or the trial. We build them after we agree
          with you on the work and its price. Prices marked “From” are starting
          prices.
        </li>
      </ul>
      <h2>Using TAG CRM lawfully</h2>
      <ul>
        <li>Only add people you’re allowed to contact.</li>
        <li>
          Follow India’s rules on Do Not Disturb, commercial calls and messages
          and SMS registration, the data protection law, and the rules of services
          you connect such as WhatsApp.
        </li>
        <li>
          Don’t send spam, harass anyone, upload harmful files, try to break into
          the service, copy it or resell it.
        </li>
      </ul>
      <h2>Your data</h2>
      <p>
        Your leads and documents belong to you. You let us store and process them
        only to provide the service. You can download your leads at any time. See
        our <a href="/privacy">privacy policy</a>.
      </p>
      <h2>AI answers</h2>
      <p>
        Ask TAG can make mistakes. Check important details before you act on them
        or send them to a customer.
      </p>
      <h2>Service and support</h2>
      <p>
        We work to keep TAG CRM running, but can’t promise it will never be
        interrupted. Phone networks and connected services are outside our
        control.
      </p>
      <h2>Suspending an account</h2>
      <p>
        We may suspend an account that breaks these terms or the law, or puts
        others at risk. Where we can, we’ll tell you first and give you time to
        fix it. You can stop using TAG CRM at any time.
      </p>
      <h2>Responsibility</h2>
      <p>
        As far as the law allows, we aren’t liable for lost profit, lost deals or
        indirect losses, and our total responsibility is limited to what you paid
        us in the 12 months before the claim.
      </p>
      <h2>Law and disputes</h2>
      <p>
        Indian law applies. The courts of <Fact name="courts" label="city" /> have
        jurisdiction.
      </p>
      <p>
        Questions? <Mail />. Cancelling and refunds are covered in the{" "}
        <a href="/refund">refund policy</a>.
      </p>
    </Policy>
  );
}
