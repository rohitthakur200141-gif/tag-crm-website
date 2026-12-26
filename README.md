# TAG CRM marketing website

Next.js website with white surfaces, a sapphire and turquoise particle model and 30 industry pages in English and Hindi.

## Run locally

Use Node.js 22 or 24 and npm. Open a terminal inside the extracted folder and run

```sh
npm ci
npm run dev
```

Open [the selector](http://localhost:3000).

## Production

```sh
npm run build
npm run check
npm start
```

The build creates the static site in `out/`. Upload the contents, including `_next/`, to a static host with clean URLs. For example, `/doctor-crm` should serve `/doctor-crm.html`. The build also writes `/hi/index.html` for hosts that prefer directory indexes. The development server and the production preview use separate commands. Stop one before launching the other.

## Industry selection

The homepage contains only the full-screen chooser. Selecting a tile updates the preview. Continue confirms that choice and opens its route. Back opens the entire list with no choice set. A direct visit to an industry page, for example from Google, shows that page straight away. The key is scoped to the browser tab and shared between English and Hindi, using sessionStorage with a history-state fallback. This preference only controls navigation. Keep authentication in the CRM itself. The public page HTML still includes the industry content. JavaScript is required to continue.

## Content and search engines

The words for every business are in `content/en-industries.json` and `content/hi-industries.json`. To add a business, add it to both files, put its key in one group in `content/groups.mjs` and in `config.js`, `components/Pricing.jsx` and `components/IndustryGate.jsx`, change the counts in `scripts/check.mjs`, then run `scripts/voice.py`. Each page needs its own problem, examples and answers: Google treats copies with only the business name changed as spam.

`components/Why.jsx` is the "Why you need a CRM" section, `components/Guide.jsx` is the page at `/crm-for-business`. The questions in `components/Workflow.jsx` are also sent to search engines as structured data. `scripts/finish.mjs` writes `sitemap.xml` and `llms.txt` during the build. The `-pricing` pages are `noindex` because they are the same for every business.

After uploading, add the site in Google Search Console and submit `/sitemap.xml`.

## Reviews, logos and screens

`content/proof.mjs` holds customer reviews and logos. Both lists are empty, so those sections stay hidden. Add only real customers who agreed in writing, with the date they agreed; the build check refuses entries without it. The early customer offer is in the same file.

The pictures in `public/screens` are real CRM screens (phone size, 640 × 1247) filled with invented customers, and the page says so. Take new ones when the look of the CRM changes.

## Plans and pricing

All three plans appear below each industry introduction. Pricing jumps to #pricing. Existing -pricing URLs remain available for bookmarks.

A plan lasts 28 days (yearly: a year). Build with `NEXT_PUBLIC_AUTOPAY=1` once the CRM runs with `AUTOPAY=1`, so the pages say the trial needs auto-pay. Calling is ₹999 for one caller. Team includes Calling and adds assignment, reporting and manager tools for ₹1,199 per user. The calculator starts at three users. It accepts 2–200 users and applies 10% off at six or more. Prices are shown as the full price: the company isn’t registered for GST. If it registers, change the note in `components/Pricing.jsx`, `pages/terms.jsx` and `scripts/finish.mjs`, and the checkout in the CRM. Premium includes Team; its extra features are built on request after an appointment. Our services (automation, website, app, software, Meta ads) are priced in `pricing.mjs`. Requests go to the CRM (`/api/expert`), which emails us.

Automation is priced separately (`automationFrom` in `pricing.mjs`, wording in `AutomationPrices` in `components/Pricing.jsx`, and `scripts/finish.mjs`); keep it in step with `AUTOMATION` in the CRM.

Edit monthly rates and calculator rules in `pricing.mjs`. Update the short lists on the plan cards in `components/Pricing.jsx`, the full lists (the "See all features" window, `components/Features.jsx`) in `content/features.mjs`, and styles in `public/pricing.css`. The full lists must match `more` in the CRM's `lib/plans.js`. If changing rates also update the price checks in `scripts/check.mjs`. Visitors can switch between monthly and yearly prices. Totals round the discount to a rupee, the same as checkout in the CRM (`lib/plans.js` there does the real billing). No payment is processed by the site.

## Continuous zoom

The selector and the industry pages share one canvas and one set of particles. Continue mounts the chosen content and updates the address, title and canonical link immediately. The current selector fades while the same sphere moves into its measured position alongside the headline or below it on a phone. The page makes no additional content request for that switch. Back to industries reverses the move and reopens the chooser.

- `pages/[[...path]].jsx` owns the shared scene, browser history and static routes. Keep the canvas in the same position in the React tree when editing the layout.
- `components/flight.js` controls the path and timing. The entrance uses a single 1,025 ms timeline. The camera travels on a curve calculated from the actual screen positions. The selector and landing content overlap only during the transition.
- `components/particles.js` owns the simulation and glow texture. It retains rotation, colour and depth during the switch. `public/flight.css` handles layering and scroll locking.
- Pausing motion or enabling the device's reduced motion setting skips the zoom. The selector still requires a choice and Continue.

## Scroll animation

On computers one particle canvas follows the page: a sphere, a cube, the growth chart beside the benefits, a clock by the workflow and a phone by the final demo request. Scrolling back reverses the sequence.

On phones (800px and narrower) every section has its own picture in the flow of the page (`.shape-band`, shapes 2 to 4). It forms when it scrolls into view and never covers text. Finished shapes keep moving on every screen: the chart swells, the clock runs and the phone rings. Pause motion and the system reduced motion preference switch to still shapes.

Hover over the sphere to turn and move it. The field clears around the pointer and a small group of particles orbits the opening. Moving away releases the effect. Touch uses passive pointer events so scrolling stays available. Pause motion and reduced motion disable the interaction. The drift, radius and speed settings are in components/particles.js.

Keep the five data-signal attributes in order when changing the layout. Run `npm run check` after building to check every route in both languages.

## Footer

`components/Footer.jsx` and `public/footer.css` follow the footer on taskauraglobal.com (black and gold), with TAG CRM's own links. It is on every industry, pricing and policy page. The industry selector fills one screen and keeps its small links.

## Listen button

Each English industry page has a **Listen** button that reads the page aloud. The sound files are in `public/voice/` and are only downloaded when someone presses it. They were made on a normal computer with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0, voice `hf_beta`), so the site needs no speech service and there is no cost per listen.

After changing the wording in `content/en-industries.json`, run `scripts/voice.py` again (the steps are at the top of that file). `npm run check` fails if a page and its sound no longer match. Hindi pages have no button yet.

## Glass look

`public/glass.css` is the look of every page, the same as inside the CRM: clear glass on soft white (`--soft`). Cards and buttons are raised and catch the light, fields are pressed in, and the main button of each part is blue glass. Change `--spark` (words, icons), `--dot` (bars, rings) and `--blue-glass` (main buttons) there to recolour the accents. It is in a CSS layer, because `white.css` uses `!important` too and a layer wins over it. Real blur is only used where something sharp is behind the glass, so scrolling stays quick. Blue is the only accent: a colour for every kind of button was tried on 26 December 2026, and the owner found it too colourful.

`components/glass.js` moves the light under the mouse, tilts the cards and draws the ring where a button is pressed. It also marks the page (`data-still`) when motion is paused or not wanted.

## Edit

- `components/Brand.jsx` and `components/Brand.module.css` control the shared header and footer identity. The full company logo is in `public/taskaura-global.webp`, the custom CRM lettering in `public/crm-lettering.svg`. The monogram alone is used as the browser icon.

- The logo and the links at the top are the first row of the hero and lie on its plate of glass. There is no bar of its own, and the row leaves with the hero when you scroll. Its height (`--bar`) and the gap around the plate (`--plate`) are in `public/industry.css`, the sizes of the links at the top of `public/pricing.css`, the plate and the tray under "The hero" in `public/glass.css`. The page body starts behind this row: Safari cuts off glass that sticks out of it.

- Edit colours, buttons and shadows in public/glass.css, the layout of the light theme in public/white.css and the particle colours in components/particles.js.

- Edit both language files in `content/` for industry content, walkthroughs and homepage metadata. The entry and industry views are in `components/IndustryGate.jsx`, `components/Industry.jsx` and `components/Workflow.jsx`. Gate styles are in `public/welcome.css`.
- `pages/[[...path]].jsx` builds the marketing pages and metadata. `scripts/finish.mjs` writes the sitemap and llms.txt.

## Configuration

The website works with the supplied defaults. Before building for a new domain, set the public environment variables in your hosting build settings or shell. Rebuild after changing them.

- `NEXT_PUBLIC_SITE_URL` sets the origin for canonical links, social cards, structured data, robots and sitemap. Use a full HTTPS origin without a path.
- `NEXT_PUBLIC_SUPPORT_EMAIL` sets the contact email.
- `NEXT_PUBLIC_APP_URL` is the CRM’s address. “Start free trial” opens its sign-up with the industry and language chosen, and “Sign in” appears. While blank, plan buttons open the enquiry form.
- `NEXT_PUBLIC_LEAD_URL` is where demo requests go: in your own TAG CRM open Lead sources, add a Website form and copy its `/api/in/…` address. Requests then join your call queue with consent recorded. While blank, the form prepares an email draft.

Copy `.env.example` to `.env.production.local` to set these.

## Policy pages

`/privacy`, `/terms`, `/refund` and `/contact` (English) read their business details from `business.mjs`. Until every value there is filled in, the pages show marked gaps, stay out of the sitemap and ask search engines not to list them. `npm run build` prints what’s missing. Have them checked by a lawyer before launch.

Lead storage, sign-in and payments all happen in the CRM, which is a separate project.

## Files that browsers keep

The design files in `public/*.css` get a `?v=` address that changes by itself with the file, so a returning visitor
always gets the new design. For the CRM pictures in `public/screens`, raise the number in `components/Proof.jsx`.
