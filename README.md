# HOMESIC website

The public HOMESIC website: 47 content pages plus a 404, built from `HOMESIC_Website_Master_Specification.pdf`.

**No software, client portal, project tracking or dashboards.** This is the public website only.

## Pages

- Home
- About
- Services index + 8 service pages
- Projects index + 8 project-detail pages
- 7 guide pages
- 14 city pages + a Cities index (Mumbai, Pune, Kolkata and Jharkhand restored)
- 2 offering pages
- Press coverage
- Testimonials page with the three exact published testimonials
- Contact
- 404

## Original-content additions

- Twelve-item scope list on the home page.
- General three-question FAQ on the home page.
- Five-step design-to-handover process in the studio section.
- Sustainability and four best-practice blocks on the About page.
- About stats: 275+ completed projects, 30+ professionals, 100% quality/sustainability focus, 10+ years.
- Named team: Tej Pratap Singh (Founder), Nisha Singh (Co-Founder), Ritu Singh (Design Head).
- Branch offices: Gurugram, Bokaro, Kanpur, Dhanbad and Mumbai, plus a project-enquiries card.
- Second phone number: +91 82104 54320.
- Four named design directions and images per service page (32 new images).
- Wider HOMESIC catalogue: modular interiors, furniture, appliances and custom carpentry.
- Restored cities: Mumbai, Pune, Kolkata and Jharkhand, alongside the original ten.
- Three exact testimonials from the previous site: Myra Raj, Ritu Sharma and Mr. Sahil Jain. No new quotes were written.

Source: current homsic.com pages and the archived older HOMESIC site. The 275+ About stat and 300+ home figure come from different source pages and should be reconciled by the owner.

## Mobile redesign

- New mobile hero: short copy, two estimator cards side by side (Estimator and Auto Estimator), a full-width Book a call button and one photograph.
- Header: WhatsApp button next to the menu; 44px touch targets; compact two-column menu.
- Home: horizontal square work/service/project cards, compact 2×2 promise and studio blocks, horizontal four-stage payment strip, testimonial wheel, hidden duplicate details/contact sections.
- Payment stage boxes open a dialog with the stage detail from the company pricing guide.
- Projects: square cards in a horizontal snap row and a visible View all renders button.
- Typography: 16px mobile base, 36–43px headings, 12–15px supporting copy.
- WhatsApp CTA in the header on every page and in the home booking card. Official number: +91 85270 25058.
- Checked at 390px: all 47 pages have zero horizontal overflow.

## Readability

- Raised the microcopy floor: labels are 10.5–11px, body supporting text 12–13.5px, with stronger muted contrast.
- Removed low-value lines: the work-section note, details note, team note, FAQ note and form reassurance.
- Kept only subtext that explains a decision, a stage, a constraint or a project.
- Checked all templates at desktop and mobile; no meaningful copy below 10px except legal/status labels.

## Layout QA

- Header items now share one 44px baseline; Work, Services, Estimators, About and Contact all sit at the same vertical position.
- Section rhythm normalised to 96px desktop and 64px mobile; page sections, work, services, studio, promise, stories, booking and contact now use the same measure.
- The press strip is full-bleed, edge to edge, with four equal columns; it is not tucked into the right corner.
- Work and project captions were fixed to their image containers; the glass now overlays the photograph instead of falling below it.
- Project cards have category filters; project detail pages use a sticky enquiry/summary card.
- Checked all 47 pages at 390px: zero horizontal overflow.

## Direction

- Smoked-glass material on the header, hero caption, project captions, detail labels, booking panel and booking dialog.
- Glass uses a translucent surface, 20–32px backdrop blur, a 1px light border, a soft inner highlight and a dark gradient over photography.
- The dark green plant-shop palette and 3D plants from the reference were not copied. The effect was translated to HOMESIC photography and its white page.

- White background throughout. Photography and type carry the page; pink is an accent.
- Header is simplified to Work, Services, Estimators, Cities, About, Contact, one booking button and a WhatsApp shortcut.
- Header turns translucent with a blur when the page scrolls.
- Buttons are rounded, with a soft lift and a clear hover state.
- No token, no payment step for an enquiry, and no payment link.
- The primary conversion is a 30-minute call, booked with a date and time.

## Booking

Every “Book a call” button opens a dialog with:

- Name, phone and city
- Preferred date (calendar)
- Preferred time
- A short note

No payment is requested. The form validates in the browser and shows a success state. There is no backend; connect the request to WhatsApp, email or a calendar service before launch.

## Kitchen estimator

Live link: **https://aryan-homesic.github.io/homesic-kitchen-estimator/**

It is linked from:

- The hero
- The Estimators section on the home page
- The Estimators menu
- The footer

A wardrobe estimator card and menu item are reserved, marked “coming soon”. No fake link is attached. The mobile Auto Estimator card opens the company full-home estimate form at **https://db.homsic.com/**.

## Payments and warranty

The home page now states the offer directly:

- One team coordinates civil work, carpentry, plumbing, electricals, painting and installation.
- Payments are highlighted in four stages from the company pricing guide: 10% booking/site measurement, 50% production/material release, 35% before shutters and hardware, 5% after handover.
- Scope, materials, dates and payments are in a signed agreement.
- 10-year warranty with free replacement of damaged parts.

These claims came from the current HOMESIC site and need owner confirmation before launch.

## Testimonials

All three quotes are reproduced exactly from the previous website, including the original wording and names:

- Myra Raj
- Ritu Sharma
- Mr. Sahil Jain

The home carousel is a three-card wheel; the full page is `/testimonials/`. Clicking any card opens the page. No testimonial was generated, reworded or added.

## Press

The banner after the hero uses four publications found with real HOMESIC articles:

- Fox Story India, 27 October 2025
- Business Up 2 Date, 7 October 2025
- The City Carnival, 11 October 2025
- The Indian Publisher, 25 October 2025

Every logo links to one press page (`/press/`). That page links to the original article on each publication. No other channels are shown because no article was found for them.

## Palette

| Name | Hex |
|---|---|
| White | `#FFFFFF` |
| Cloud Whisper | `#CDDDDD` |
| Petal Sugar | `#FECBCB` |
| Rose Fog | `#EDD8DC` |
| Blush Mirage | `#F1B3B8` |
| Velvet Bloom | `#F49399` |

`#111111` is text, buttons and hairlines. Pink is used sparingly.

## Run

```bash
cd homsic-portfolio
python -m http.server 8081
# http://localhost:8081
```

Open `index.html` directly for the home page. Every internal page link points to an explicit `index.html`, so the site works from the folder and on a server.

## Build

```bash
python build.py
```

Writes every `index.html`, `404.html`, `sitemap.xml` and `robots.txt`.

## Project galleries and lightbox

- Project, render, design and detail images open in a full-screen lightbox with previous/next controls.
- Project cards retain their page links; clicking the image opens the lightbox, clicking the title/caption opens the project.
- “View all projects” on the home page leads to the complete project index.
- “View all renders” on the Projects page opens the render/work-in-progress set.
- Projects include a render wall with in-progress and render labels.

## Images

44 images are compressed from the current HOMESIC site: 12 project images and 32 service design images. Some are renders. Replace them with final licensed project photography before launch.

Press logos are stored in `assets/press/` and link to the four source articles.

## Owner confirmations

- 300+ homes and 10+ years
- Project quotes and schedules
- 10-year warranty wording
- Press usage permission
- Booking destination (WhatsApp, email or calendar)
