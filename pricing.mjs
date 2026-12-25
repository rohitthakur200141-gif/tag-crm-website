// Prices in INR for one 28-day plan. yearly = the per-month price when a year is paid up front.
// Keep these and teamBill in step with lib/plans.js in the CRM, which does the real billing.
export const plans = Object.freeze({
  calling: 999,
  team: 1199,
  yearly: Object.freeze({ calling: 799, team: 999 }),
  days: 28,
  trialDays: 5,
  // Build with NEXT_PUBLIC_AUTOPAY=1 once the CRM runs with AUTOPAY=1: the trial then needs auto-pay, and the pages say so.
  autopay: process.env.NEXT_PUBLIC_AUTOPAY === "1",
  percentOff: 10,
  discountAt: 6,
  minUsers: 2,
  defaultUsers: 3,
  maxUsers: 200,
});
// Automation is sold separately: the starting price for WhatsApp or Instagram, paid once. Anything else is quoted.
// Keep in step with SERVICES in the CRM's lib/plans.js.
export const automationFrom = 35000;
// Our other work, also sold separately: a website (starting price, paid once) and Meta ads (starting price every month).
export const websiteFrom = 41000;
export const adsFrom = 21000;
const rupees = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const precise = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
export function money(amount) {
  return "₹" + (Number.isInteger(amount) ? rupees : precise).format(amount);
}
// The bill for 28 days, or for a whole year. The saving is rounded to a rupee, as at checkout.
export function teamBill(users, period = "month") {
  if (
    !Number.isInteger(users) ||
    users < plans.minUsers ||
    users > plans.maxUsers
  )
    throw new RangeError(
      "Team size must be between " + plans.minUsers + " and " + plans.maxUsers,
    );
  const subtotal =
    period === "year" ? plans.yearly.team * users * 12 : plans.team * users;
  const saving =
    users >= plans.discountAt
      ? Math.round((subtotal * plans.percentOff) / 100)
      : 0;
  return { users, total: subtotal - saving, saving };
}
export const pricingPath = (path) => path + "-pricing";
