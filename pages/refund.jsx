import Policy, { Mail } from "../components/Policy";
import { plans } from "../pricing.mjs";

export default function Refund() {
  return (
    <Policy
      path="refund"
      title="Refund and cancellation"
      description="How cancelling a TAG CRM plan works, and what happens if you were charged by mistake."
    >
      <h2>Try it first</h2>
      <p>
        Every new account gets {plans.trialDays} days free,{" "}
        {plans.autopay
          ? "with nothing to pay when you set up auto-pay, so you can decide before paying. We email you before the trial ends."
          : "with no card needed, so you can decide before paying."}
      </p>
      <h2>Cancelling</h2>
      <p>
        {plans.autopay
          ? "You can cancel auto-pay anytime in the CRM, on the Plan & billing page. Cancel before the trial ends and you pay nothing. After you cancel, no new payment is taken and your plan runs to its last day. If you paid without auto-pay, the plan simply ends on its last day."
          : "Plans don’t renew or charge you by themselves, so there’s nothing to switch off. If you don’t pay again, the plan ends on its last day."}{" "}
        You can still see and download your leads after that.
      </p>
      <h2>Refunds</h2>
      <p>
        Payments for 28-day and yearly plans aren’t refundable once the plan has
        started, including for unused days or users. Please use the free trial to
        decide. This doesn’t affect any refund the law entitles you to.
      </p>
      <h2>Payment taken, but no plan?</h2>
      <p>
        If money left your account and your plan didn’t start, or you were charged
        twice, send us the payment ID. We’ll start the plan, or return the wrong
        charge to the original payment method.
      </p>
      <h2>How to reach us about a payment</h2>
      <p>
        Write to <Mail /> from the account owner’s email with your company name and
        payment ID.
      </p>
    </Policy>
  );
}
