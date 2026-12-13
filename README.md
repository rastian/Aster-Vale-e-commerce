# Aster & Vale — storefront

*Made slowly. Worn often.* A Berlin slow-fashion boutique: one homepage plus the interactive states needed to branch and capture flows. Dependency-free static site (HTML / CSS / vanilla JS) — open `index.html` from any static server; Scaff serves it directly.

```
index.html        page shell: home / collection / about / contact views, menu / search / quick view / bag dialogs
css/styles.css    tokens + components (everything visual lives here)
js/app.js         catalogue (incl. photo ids), URL-state sync, dialogs, filters, search, bag, newsletter, contact form
assets/*.svg      local SVG art — now the offline fallback behind the photos
docs/photo-picks.html  contact sheet of the Unsplash candidates considered per product (for re-picking)
```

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

Every state is a query string on `/`, so it is directly loadable, back/forward-safe, and capturable. Params compose (e.g. a quick view over the collection).

| State | URL |
| --- | --- |
| Homepage | `/` |
| Collection (New In) | `/?view=collection` |
| Collection, category | `/?view=collection&category=clothing` · `…&category=objects` |
| Collection, filters open | `/?view=collection&filters=open` |
| Collection, filters open **and applied** | `/?view=collection&filters=open&material=wool` (also `category=`, `colour=`; comma-join for several: `material=wool,silk`) |
| Collection, no matches | `/?view=collection&filters=open&material=silk&category=objects` |
| About | `/?view=about` |
| Contact | `/?view=contact` |
| Contact, help section (footer Help links) | `/?view=contact#delivery` · `…#repairs` · `…#sizing` · `…#visit` · `…#contact-form` |
| Contact form, invalid | `/?view=contact&contact=invalid` |
| Contact form, sent | `/?view=contact&contact=success` |
| Contact, topic preselected | `/?view=contact&topic=repairs#contact-form` (`order`, `repairs`, `sizing`, `visit`, `other`) |
| Legal (imprint · privacy · terms) | `/?view=legal` · `…#imprint` · `…#privacy` · `…#terms` |
| Collection, piece not found (stale product link) | `/?view=collection&notice=not-found` — also where any unknown `?quickview=` id lands |
| Quick view, size sold out | `/?quickview=alba-wool-coat&size=XS` (`soldOut` sizes: Alba XS, Ines S) |
| Search, help result | `/?search=returns` (pages answer "returns", "repair", "size", "contact", "about", "newsletter", "imprint") |
| Quick view, no size (Add disabled) | `/?quickview=alba-wool-coat` |
| Quick view, size selected | `/?quickview=alba-wool-coat&size=M` |
| Quick view, size guide open | `/?quickview=alba-wool-coat&guide=open` (sized clothing only; hidden for one-size pieces) |
| Add-to-bag success drawer | `/?bag=added&item=alba-wool-coat&size=M` |
| Add-to-bag success, one-size piece (size implied) | `/?bag=added&item=vale-leather-bag` |
| Bag drawer (current contents) | `/?bag=open` |
| Checkout step (simulated payment, needs a non-empty bag) | `/?bag=checkout` |
| Order confirmation | `/?bag=confirmed` (shows the last placed order; a sample order when loaded directly) |
| Journal index · entry | `/?view=journal` · `/?view=journal&entry=wool` (`wool`, `lodz`, `repairs`) |
| Search overlay, empty | `/?search=` |
| Search results for "wool" | `/?search=wool` |
| Search, no results | `/?search=denim` |
| Newsletter focused | `/?newsletter=focus` |
| Newsletter invalid email | `/?newsletter=invalid` |
| Newsletter success | `/?newsletter=success` |
| Mobile menu open | `/?menu=open` (at ≤ 900px) |

All of these are also listed as real links in the hidden `#state-registry` nav at the end of `index.html` (`aria-hidden`, `tabindex="-1"`, visually clipped), so crawlers and the Scaff canvas can discover every state from `/`. Add new states there and in this table.

Product ids: `alba-wool-coat`, `sol-rib-knit`, `mira-slip-dress`, `vale-leather-bag`, `ines-cotton-shirt`, `noor-linen-trouser`, `lune-wool-throw`, `tove-linen-apron`. Sizes: `XS S M L` (clothing) or `One size` (objects, auto-selected). Anchors on the homepage: `#materials` (editorial), `#journal`, `#newsletter`; on Contact: `#visit`, `#contact-form`, `#delivery`, `#repairs`, `#sizing`.

**Link routing** — `?view=…#section` links pick the view, then scroll to the section (used by the footer Help column and the mobile menu). A plain `#section` link stays on the current view when its target is visible there (skip link, in-page anchors) and otherwise goes home first (footer Materials / Journal / Newsletter). Unknown `?view=` values fall back to the homepage.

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
- **Unknown product ids** (`?quickview=…` that doesn't exist) redirect to the collection with `notice=not-found` rather than silently showing the homepage.
- **Journal** (`JOURNAL` in `js/app.js`) is an index of three notes plus an article view with a hero, standfirst, body, "Pieces mentioned" cards and prev/next. The homepage editorial band's "Read about our wool" opens the `wool` entry. The imprint carries sample company details (directors, HRB, VAT id) — replace with the real ones before launch.
- **Filters** render counts per option, applied chips with remove buttons, "Clear all", a live result count, and an empty state.
- **Search** filters name, material, colour and description as you type, highlights matches, and offers material suggestions when nothing matches. Bag contents persist in `sessionStorage`.
