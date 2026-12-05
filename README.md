# HOMESIC website

The complete website built from `HOMESIC_Website_Master_Specification.pdf`, plus 8 project-detail pages and a 404.

**No software.** No client portal, project viewing, dashboards or operational pages. This is the public website only.

## Pages

- Home
- About
- Services index + 8 service pages
- Projects index + 8 project-detail pages with project data, gallery, indicative quotation and payment schedule
- 7 guide pages
- 10 city pages
- 2 offering pages
- Contact
- 404

40 content pages: the 32-page plan plus 8 project-detail pages, and 404. The original `/sample-page/` is retired.

## Premium and conversion pass

- Reduced the all-pastel surface to Cloud, Ink and one accent. Work and footer are dark; pink is now an accent, not the default.
- Removed every eyebrow label, the circular 300+ badge, the vertical portfolio label and the rounded-pill buttons.
- Squared the photography and cards; kept the serif display face but reduced its scale.
- Added proof above the fold: 300+ homes, 10+ years, Gurugram and Delhi NCR.
- Added client stories, press names, a clearer “Book a consultation” CTA and a mobile CTA bar.
- Reframed the token section from “Start with a token” to “Start with a conversation”.
- Added indicative project values and a proof line to the closing CTA.

## Placeholder data to approve

The following are placeholders for owner review, not verified claims:

- Client stories and names
- Press names
- 300+ homes and 10+ years
- ₹2.5 lakh kitchen and ₹8 lakh full-home starting values
- Project quotes, totals and payment schedules
- Token amount and refund wording

## Palette

Strictly the five supplied codes:

| Name | Hex |
|---|---|
| Cloud Whisper | `#CDDDDD` |
| Petal Sugar | `#FECBCB` |
| Rose Fog | `#EDD8DC` |
| Blush Mirage | `#F1B3B8` |
| Velvet Bloom | `#F49399` |

`#111111` is used only for text and hairlines. No other UI colours are introduced. The logo is a single-colour Velvet Bloom mark. Photography keeps its natural colours.

## Run

```bash
cd homsic-portfolio
python -m http.server 8081
# http://localhost:8081
```

Open `index.html` directly for the home page. Every internal page link points to an explicit `index.html`, so the site works from the folder without a server and still works on a server.

## Build

The pages are generated from data in `build.py`:

```bash
python build.py
```

It writes every `index.html`, `404.html`, `sitemap.xml` and `robots.txt`.

## Token flow

The home page and every page header show a **₹10,000 design-session token** placeholder. The dialog asks for a secure payment link; no payment is taken on this site.

Change the amount in one place:

```js
const TOKEN_AMOUNT = '₹10,000';
```

in `app.js`.

## Forms

- Token form: name, phone, city; request a payment link
- Contact form: name, phone, email, city, service, message
- Both validate in the browser and show a success state. No backend is connected.

## Images

12 project images are compressed from the current HOMESIC site. Some are renders. Replace them with final licensed project photography before launch.

## Notes

- Press and claims from the old site are not repeated unless verified.
- No client portal or operations software is linked.
- The 404 uses a plain, useful return path.
- Sitemap and robots are included.
