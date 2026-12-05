# HOMESIC Portfolio

A front portfolio website only. No software, no client login, no project viewing, no dashboards.

## Open

`index.html`

## Sections

- Hero
- Selected work
- Services
- Details photo gallery
- Studio
- Token reservation
- Contact

## Palette

Strictly the five supplied codes:

| Name | Hex |
|---|---|
| Cloud Whisper | `#CDDDDD` |
| Petal Sugar | `#FECBCB` |
| Rose Fog | `#EDD8DC` |
| Blush Mirage | `#F1B3B8` |
| Velvet Bloom | `#F49399` |

`#111111` is used only for text and hairlines because the palette has no dark tone. No other UI colour is introduced. The logo is a single-colour Velvet Bloom mark; photography is natural.

## Token flow

The page shows a **₹10,000 design-session token**. The button opens a form and asks for a secure payment link. No payment is charged on the page and no backend is connected.

To change the amount, edit:

```js
const TOKEN_AMOUNT = '₹10,000';
```

in `app.js`. It updates the section, the form and the dialog.

## Run

```bash
cd homsic-portfolio
python -m http.server 8081
# http://localhost:8081
```

## Notes

- Eight project photos are compressed from the current HOMESIC site: four in Selected work and four in the Details gallery. Replace them with the final licensed photography before launch.
- The token amount and refund policy need confirmation.
- The payment link should be replaced with Razorpay/UPI/WhatsApp Business when the flow is connected.
- No operational software is linked or shown.
