# HOMESIC website

The complete 32-page website plus 404, built from `HOMESIC_Website_Master_Specification.pdf`.

**No software.** No client portal, project viewing, dashboards or operational pages. This is the public website only.

## Pages

- Home
- About
- Services index + 8 service pages
- Projects
- 7 guide pages
- 10 city pages
- 2 offering pages
- Contact
- 404

32 content pages, 33 URLs including the system 404. The original `/sample-page/` is retired.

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
