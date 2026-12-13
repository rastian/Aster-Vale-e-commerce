# Aster & Vale — storefront

*Made slowly. Worn often.* A Berlin slow-fashion boutique. Dependency-free multi-page static site (HTML / CSS / vanilla JS) — serve the folder from any static host (GitHub Pages, Netlify, `python -m http.server`); Scaff serves it directly. No build step.

```
index.html                 home
collection/index.html      the edition, with filters (?category=, ?material=, ?colour=)
journal/index.html         journal index
journal/{wool,lodz,repairs}/index.html   one file per entry
about/  contact/  legal/   each index.html
css/styles.css             tokens + components (everything visual lives here)
js/app.js                  catalogue, shared dialogs (menu / search / quick view / bag), filters, search, bag, forms
assets/*.svg               local SVG art — the offline fallback behind the photos
docs/photo-picks.html      contact sheet of the Unsplash candidates considered per product
```

## Pages and the shared shell

Every page is a complete HTML file with its own `<title>`, description and URL, so it is crawlable and shareable without JavaScript. Two attributes tie a page to the shared script:

- `<html data-root="../">` — the relative path back to the site root. All links and asset paths are written relative to it, so the site works from a sub-path (e.g. a GitHub Pages project site) as well as a domain root.
- `<body data-page="contact">` — names the page for nav highlighting (`aria-current`) and page-specific behaviour (collection filters, contact form, newsletter).

The **header and footer are repeated in each file** on purpose: they must exist without JS. When you change them, change them in all nine files (`grep -l 'class="nav"'`). The four **dialogs** (menu, search, quick view, bag) are JS-only, so `js/app.js` injects them once at the end of `<body>` on every page instead of duplicating that markup. Any element with `data-products="id,id"` (or `"home"`) is filled with product cards.

## Imagery

Product, hero and editorial images are free **Unsplash** photos, hotlinked from `images.unsplash.com` and resized/cropped server-side (`fit=crop&w=…&h=…` gives the 4:5 frame; `auto=format` serves WebP/AVIF). Each product in `PRODUCTS` carries `photo: { id, by, at }`; `productImg(p, { sizes, widths })` in `js/app.js` builds the `<img>` with `srcset`/`sizes`, and the hero/editorial `<img>`s in `index.html` are written out by hand. A delegated `error` listener swaps any failed image for its `data-fallback` SVG, so every state still renders offline. Photographer credits are rendered into `.footer-credits` from the catalogue (Unsplash licence: free to use, attribution appreciated). The hero uses `<picture>` with a focal-point landscape crop under 900px, where the frame is 5:4.

To swap a photo: pick a non-Unsplash+ image, paste its `photo-…` id into the catalogue (or the hero/editorial URLs) with the photographer's name and handle; no other change is needed.

## Visual system

**Colour** — `--paper #FFFCF6` (page), `--bone #F4F0E7` (surfaces, announcement, editorial band), `--ink #1D1D1A` (text, primary buttons), `--clay #B46148` (accent: ampersand, bag count, low-stock dot, invalid state), `--olive #66705B` (eyebrows, success, delivery progress), `--line #D8D1C4` (all hairlines). Text-on-light variants are deepened for 4.5:1: `--clay-ink #8E4A35`, `--olive-ink #4F5847`, `--ink-soft #5A5A54` (secondary copy).

**Type** — Display serif `--font-display` (Iowan Old Style → Palatino → Baskerville → Georgia), weight 400, tracking −0.012em, used for `.display` (clamp 44–88px, line-height 1.05), `.h2`, `.h3`, card names, brand mark. UI sans `--font-ui` (system stack) for everything else: body 16/1.6, `.small` 14, `.eyebrow` 12px uppercase, 0.14em tracking in olive-ink.

**Space** — 4px base, `--s-1…--s-10` (4 → 128px). Page gutter `--gutter` clamp(20–56px), max width 88rem. Sections `--s-9` (96px) on desktop, `--s-8` (64px) under 720px.

**Shape** — `--radius 12px` on frames, cards, dialogs and success panels; `--radius-sm 8px` on small chips; pills for buttons, inputs and size selectors. Borders are always `1px solid var(--line)`.

**Controls** — min height `--tap 44px` on every button, link row, checkbox row, size pill and chip. Focus ring `--ring`: 2px paper gap + 2px ink, on `:focus-visible` (clay ring on invalid inputs). Disabled primary: bone fill, ink-soft text, `cursor: not-allowed`.

**Motion** — `--ease cubic-bezier(.2,.7,.2,1)`, 160 / 260 / 420ms. Drawers slide 24px, overlays fade-up 10px, card images scale 1.025 on hover. `prefers-reduced-motion` collapses all to 1ms.

**Components** — announcement bar · sticky header (`.nav`, 72px / 64px mobile) · hero (7/5 grid, media first on mobile) · `.card` (4/5 frame, tag, hover "Quick view") · editorial band (5/4/3 grid, `.facts` list) · newsletter `.field` · collection toolbar + `.filters` aside + `.chip`s · native `<dialog>`s: `.menu` (left drawer), `.search` (top overlay), `.quickview` (centred, 2-col, with a `.size-guide` disclosure), `.drawer` bag (right) · pages: `.page-head` (crumbs + title + lede, shared with the collection head), `.split` (two columns → one at 900px), `.prose`, `.principles` (4 → 2 → 1 columns) and `.help-grid` (3 → 1), `.cta-band`, `.contact-form` (`.form-row`, `textarea.input`, `select.input`).

## State URLs

Pages are real paths; overlay and in-page state is a query string on whichever page you are on, so every state is directly loadable, back/forward-safe and capturable. Overlays compose with any page (`/about/?bag=open`).

| State | URL |
| --- | --- |
| Homepage | `/` |
| Collection (New In) | `/collection/` |
| Collection, category | `/collection/?category=clothing` · `…?category=objects` |
| Collection, filters open | `/collection/?filters=open` |
| Collection, filters open **and applied** | `/collection/?filters=open&material=wool` (also `category=`, `colour=`; comma-join for several: `material=wool,silk`) |
| Collection, no matches | `/collection/?filters=open&material=silk&category=objects` |
| Collection, piece not found (stale product link) | `/collection/?notice=not-found` — also where any unknown `?quickview=` id on any page redirects |
| Journal index · entry | `/journal/` · `/journal/wool/` · `/journal/lodz/` · `/journal/repairs/` |
| About | `/about/` |
| Contact | `/contact/` |
| Contact, help section (footer Help links) | `/contact/#delivery` · `#repairs` · `#sizing` · `#visit` · `#contact-form` |
| Contact form, invalid | `/contact/?contact=invalid` |
| Contact form, sent | `/contact/?contact=success` |
| Contact, topic preselected | `/contact/?topic=repairs#contact-form` (`order`, `repairs`, `sizing`, `visit`, `other`) |
| Legal (imprint · privacy · terms) | `/legal/` · `#imprint` · `#privacy` · `#terms` |
| Quick view, no size (Add disabled) | `/?quickview=alba-wool-coat` (any page) |
| Quick view, size selected | `/?quickview=alba-wool-coat&size=M` |
| Quick view, size sold out | `/?quickview=alba-wool-coat&size=XS` (`soldOut` sizes: Alba XS, Ines S) |
| Quick view, size guide open | `/?quickview=alba-wool-coat&guide=open` (sized clothing only) |
| Add-to-bag success drawer | `/?bag=added&item=alba-wool-coat&size=M` |
| Add-to-bag success, one-size piece (size implied) | `/?bag=added&item=vale-leather-bag` |
| Bag drawer (current contents) | `/?bag=open` |
| Checkout step (simulated payment, needs a non-empty bag) | `/?bag=checkout` |
| Order confirmation | `/?bag=confirmed` (last placed order; a sample order when loaded directly) |
| Search overlay, empty · results · help result · no results | `/?search=` · `/?search=wool` · `/?search=returns` · `/?search=denim` |
| Newsletter focused · invalid · success | `/?newsletter=focus` · `/?newsletter=invalid` · `/?newsletter=success` (homepage only) |
| Mobile menu open | `/?menu=open` (at ≤ 900px) |

All of these are also listed as real links in the hidden `#state-registry` nav at the end of `index.html` (`aria-hidden`, `tabindex="-1"`, visually clipped), so crawlers and the Scaff canvas can discover every page and state from `/`. Add new states there and in this table.

Product ids: `alba-wool-coat`, `sol-rib-knit`, `mira-slip-dress`, `vale-leather-bag`, `ines-cotton-shirt`, `noor-linen-trouser`, `lune-wool-throw`, `tove-linen-apron`. Sizes: `XS S M L` (clothing) or `One size` (objects, auto-selected). Anchors on the homepage: `#materials`, `#newsletter`; on Contact: `#visit`, `#contact-form`, `#delivery`, `#repairs`, `#sizing`; on Legal: `#imprint`, `#privacy`, `#terms`.

**Link routing** — links to other pages are ordinary navigation. Only `?…` links on the same page (bag, search, quick view, filters) are intercepted and applied with `pushState`, so overlays open without a reload. Hash links are native; from inside an open dialog they close the overlay first.

## Interaction rules

- **Add to bag** stays disabled until a size is chosen; the note under it explains why, then confirms the size (and low stock). Adding closes the quick view and opens the bag drawer with an "Added to your bag" status, line items, quantity steppers, and the free-delivery progress toward €150. Exactly one line is added, in the chosen size; the new line is highlighted ("Just added") and announced. A `bag=added` URL for a multi-size piece **without** `size=` adds nothing — a default size is never assumed.
- **Checkout** shows a busy state ("Opening checkout…", `aria-busy`) and then opens the checkout step inside the drawer (`bag=checkout`): an inline notice that payment is simulated, an order summary, totals, "Pay" and "Back to bag". **Pay** shows "Placing your order…", moves the bag into `sessionStorage` (`av-last-order`) as order `AV-nnnn`, empties the bag, and opens the confirmation (`bag=confirmed`): thank-you status, what was ordered, paid total, returns/contact links quoting the order id, and a newsletter nudge. Nothing is charged.
- **Change size in the bag**: multi-size lines carry a size `<select>`; choosing another size moves the line (merging into an existing line of that size). Sold-out sizes are disabled in the list.
- **Dialogs** are native `<dialog>` elements: Escape closes, Tab is trapped, the backdrop click closes, and focus returns to the element that opened them. Opening focuses the first meaningful control (search input, first size pill, first menu link). `body` scroll locks while one is open.
- **Newsletter** validates on submit (`novalidate` + regex): error in clay with `role="alert"` and `aria-invalid`; typing clears it; success swaps the form for a status card and moves focus to it.
- **Contact form** follows the same rules per field (name, email, message required; email regex): the first error gets `role="alert"` and focus, typing clears each field's error, and `contact=success` hides the form and shows a focused status card. Nothing is sent — prototype only. Email, telephone and the delivery / returns / repair figures on the Contact page are placeholders to confirm with the atelier.
- **Size guide** in the quick view is a `<details>` disclosure (not a page) so the chosen product and size stay in view; it is hidden for one-size pieces.
- **Sold-out sizes** (`soldOut` on a product) render as dashed, struck-through pills with `aria-disabled`. They stay focusable: choosing one selects nothing and the note explains that editions aren't re-cut, with links to the newsletter (`?newsletter=focus`) and to the fit question on the contact form. A `bag=added` URL for a sold-out size adds nothing.
- **Search** matches help pages (`PAGES` in `js/app.js`) as well as products, so "returns" or "repair" lands on the answer instead of "We don't make that".
- **Unknown product ids** (`?quickview=…` that doesn't exist) redirect (`location.replace`) to `/collection/?notice=not-found` rather than failing silently.
- **Journal** is a static index (`journal/index.html`) plus one static file per entry with a hero, standfirst, body, "Pieces mentioned" cards (`data-products`) and prev/next. The homepage editorial band's "Read about our wool" opens `/journal/wool/`. New entries: copy an entry folder, edit the text, add it to the index, the search `PAGES` list and the state registry. The imprint carries sample company details (directors, HRB, VAT id) — replace with the real ones before launch.
- **Filters** render counts per option, applied chips with remove buttons, "Clear all", a live result count, and an empty state.
- **Search** filters name, material, colour and description as you type, highlights matches, and offers material suggestions when nothing matches. Bag contents persist in `sessionStorage`.
