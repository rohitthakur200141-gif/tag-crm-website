import Policy, { Fact, Mail } from "../components/Policy";

export default function Privacy() {
  return (
    <Policy
      path="privacy"
      title="Privacy policy"
      description="What TAG CRM collects, why, who it is shared with and how to see, correct or erase your data."
    >
      <p>
        TAG CRM is run by{" "}
        <Fact name="legalName" label="registered business name" /> (“we”). This
        policy covers this website and the TAG CRM app, and is written with
        India’s Digital Personal Data Protection Act, 2023 in mind.
      </p>
      <h2>Two kinds of data</h2>
      <ul>
        <li>
          <b>Your data.</b> When you visit this website, ask for a demo or have
          a TAG CRM login, we decide how your details are used.
        </li>
        <li>
          <b>Your customers’ data.</b> Leads, notes, calls, deals and documents
          that a company puts in TAG CRM belong to that company. We store and
          process them on its instructions. If a company contacted you using TAG
          CRM, please ask that company first about your data.
        </li>
      </ul>
      <h2>What we collect</h2>
      <ul>
        <li>
          <b>Demo requests:</b> name, mobile number, email, team size, industry,
          and country if you give it.
        </li>
        <li>
          <b>Accounts:</b> name, email, mobile number, company name, a scrambled
          (hashed) password, language and settings.
        </li>
        <li>
          <b>Security records:</b> sign-in times, IP address, browser and device
          type, and an activity log of important actions. We use these to keep
          each login to one phone and one computer.
        </li>
        <li>
          <b>Location:</b> only if your company switches on visit check-in, and
          only at the moment you tap “I’ve arrived” or “Leaving”. We don’t track
          you in the background.
        </li>
        <li>
          <b>Payments:</b> plan, amount and payment reference. Card, bank and
          UPI details go directly to Cashfree. We never see or store them.
        </li>
      </ul>
      <h2>Why we use it</h2>
      <p>
        To answer your request, run your account, keep it secure, take payment,
        send service messages, give support and meet legal duties. We don’t sell
        personal data.
      </p>
      <h2>Who we share it with</h2>
      <p>
        Only with services that help us run TAG CRM, and only what they need:
      </p>
      <ul>
        <li>
          Hosting and database:{" "}
          <Fact name="hosting" label="hosting company and location" />
        </li>
        <li>Cashfree, for payments</li>
        <li>
          Our email service, for emails such as sign-in codes and password
          resets
        </li>
        <li>
          Anthropic, for Ask TAG’s AI answers. The question and the lead details
          needed to answer it are sent
        </li>
        <li>ElevenLabs, when a custom voice is used to read text aloud</li>
        <li>
          Services a company connects itself, such as WhatsApp, Facebook, Google
          Ads, an SMS provider or a phone provider
        </li>
      </ul>
      <p>
        Some of these companies may process data outside India. We also share
        data when the law requires it.
      </p>
      <h2>Cookies</h2>
      <p>
        This website sets no advertising or tracking cookies. It remembers the
        industry you chose until you close the tab. The TAG CRM app uses
        necessary cookies for your sign-in, your device and your language.
      </p>
      <h2>How long we keep it</h2>
      <p>
        Account data stays while the account is open. After an account is closed
        we keep it for <Fact name="retention" label="how long" />, then delete
        it, except records such as invoices that the law requires us to keep.
        Companies can set their own clean-up of old leads inside TAG CRM.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or erase your data, withdraw your consent,
        or name someone to act for you. Write to <Mail />. Withdrawing consent
        is as easy as giving it, and doesn’t affect what was done before.
      </p>
      <h2>Children</h2>
      <p>TAG CRM is for businesses. It isn’t meant for anyone under 18.</p>
      <h2>Complaints</h2>
      <p>
        Grievance officer:{" "}
        <Fact name="grievanceOfficer" label="name of the grievance officer" />,{" "}
        <Mail />, <Fact name="address" label="office address" />. If you aren’t
        satisfied with our answer, you can complain to the Data Protection Board
        of India.
      </p>
      <h2>Changes</h2>
      <p>
        If this policy changes in an important way, we’ll say so here and tell
        account owners by email.
      </p>
    </Policy>
  );
}
