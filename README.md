# Damas Medical Center – Full Face Makeover landing page (Dermatology)

A static, bilingual landing page (English / Arabic with RTL). It is plain HTML + CSS + vanilla JavaScript: no framework, no build step and no server code. Upload the folder to any web host or CMS that can serve static files over HTTPS.

Live preview of the approved design: https://claude.ai/artifact/XYNF3NDhqC6DyoxqYzQJhG

## Folder structure

```
damas-full-face-makeover/
├── index.html              Page markup (all sections, the booking form, the face map SVG)
├── css/styles.css          All styles (brand tokens, mobile-first layout, dark-mode tokens, RTL rules)
├── js/i18n.js              ALL page text in English and Arabic (edit copy here, not in the HTML)
├── js/main.js              Behaviour: language switch, face map, FAQ, gallery, form validation, tracking
└── assets/img/             Logo, payment logos, face-map photo, doctor photos, before & after photos
```

`single-file-version/index.html` (in the zip, next to this folder) is the same page with every image and script embedded in one file. Use it only for quick previews or for hosts that accept a single HTML file; the split version above is the one to deploy.

## Go-live checklist

1. **Google Tag Manager.** Paste the GTM `<head>` snippet and the `<noscript>` snippet where `index.html` has the two `TODO (dev)` comments (top of `<head>` and right after `<body>`). Meta Pixel and any other tags run through GTM.
2. **Lead delivery to the CRM.** In `js/main.js`, replace the body of `submitLead(lead)` (marked `TODO (dev)`) with the real call to the CRM / lead endpoint. It must return a Promise: resolve on success (the thank-you screen then shows and the `form_submit` event fires), reject on failure (the visitor sees an error message and the WhatsApp option). The payload is described below.
3. **Hosting.** Serve over HTTPS on the final URL. Fonts load from Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`); no other external requests are made.
4. **Test on real phones** (iPhone Safari, Android Chrome) in both languages: open with `?lang=ar` to land in Arabic, use the language button, submit a test lead and confirm it reaches the CRM, tap WhatsApp and call buttons.
5. **Patient consent.** The before & after photos and the model photo are shown with the clinic's confirmation of written consent. Keep the signed consent forms on file.

## Tracking (dataLayer events for GTM)

All events are pushed to `window.dataLayer`.

| Event | When it fires | Extra fields |
|---|---|---|
| `form_submit` | Booking form submitted successfully (after `submitLead` resolves). Use this as the **Lead** conversion for Meta / Google. | `package: full_face_makeover`, `department: derma`, `language` |
| `cta_click` | Any tracked button or link is clicked | `cta_id` (element id), `cta_name` (see list below), `language` |
| `facemap_layer` | A visitor taps a treatment (Relax / Restore / Renew) on the face map | `layer: relax / restore / renew`, `via: chip / map`, `language` |
| `lang_toggle` | Visitor switches language | `language` |

`cta_name` values: `book_topbar`, `book_hero`, `book_pain`, `book_method`, `book_offer`, `book_gallery`, `book_steps`, `book_sticky`, `whatsapp_topbar`, `whatsapp_sticky`, `whatsapp_footer`, `whatsapp_thankyou`, `call_click`, `map_click`.

## Lead payload sent to `submitLead()`

```json
{
  "full_name": "Sara Ahmed",
  "mobile": "+971501234567",
  "department": "derma",
  "package": "full_face_makeover",
  "language": "en",
  "page_url": "https://…/?utm_source=meta&utm_campaign=…",
  "utm": { "utm_source": "meta", "utm_campaign": "…" }
}
```

The mobile number is validated as a UAE mobile (9 digits starting with 5, entered after the fixed +971 prefix); leading 0 or 971 is stripped automatically.

## Contact details used on the page

- Phone: +971 6 506 7444 (`tel:+97165067444`, in `index.html`)
- WhatsApp: 97165067444 (`WA_NUMBER` at the top of `js/main.js`); the pre-filled message text is `waMsg` in `js/i18n.js`
- Address, opening hours and license number: `foot` section in `js/i18n.js` and the footer in `index.html`

## Editing content

- **Text (both languages):** `js/i18n.js`. Each English key has an Arabic twin under `ar`. Keep the keys identical.
- **Before & after cases:** the `CASES` array at the top of `js/main.js`. Each case needs a `before` and an `after` image (portrait crops, 480×800 works well) and a `tag` (`lips`, `forehead` or `jaw`, labels set in `gallery.tags` in `i18n.js`). Cases missing either photo are hidden; the arrows appear automatically when there are 2 or more.
- **Price:** the page intentionally shows no price. `window.OFFER = { price: null }` at the top of `js/i18n.js` keeps it that way; the price boxes only show the Tabby / Tamara / ToothPay instalment message.
- **Face map:** the dots and labels are an SVG inside `index.html` (search for `map--photo`). Coordinates are on a 1000×1000 grid matching `assets/img/facemap-model.jpg`. If the photo is replaced, the dots must be repositioned.

## Notes

- Fully responsive (tested from 320 px phones to desktop), RTL-correct in Arabic, respects the visitor's reduced-motion setting, and adapts to light / dark mode.
- A sticky "Book" + "WhatsApp" bar shows on phones and hides when the booking form is on screen.
- Images are already compressed (the whole page is about 0.75 MB). Converting them to WebP is optional.
- Browser storage is used only to remember the chosen language (`damas_lang` in localStorage).
