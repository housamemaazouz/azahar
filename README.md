# AZAHAR — Maison de parfum

A multi-page perfume-house website built with plain HTML, CSS, JavaScript and Bootstrap 5.3.
Twelve perfumes, a working cart, filtering and search, a quick-view modal, and a sidebar
navigation that collapses into a drawer on mobile.

No build step, no framework, no dependencies beyond the Bootstrap and Google Fonts CDNs.
Open `index.html` or serve the folder with any static server.

## Pages

| Page | File | What it does |
| --- | --- | --- |
| Home | `index.html` | Hero, collections triptych, signature perfume, featured grid, press marquee, journal preview, newsletter |
| Collection | `collection.html` | All twelve perfumes with family filters, live note search, five sort orders, empty state |
| Product | `product.html?id=zahra` | Gallery with three views, size picker with live pricing, quantity, notes, sillage/longevity meters, accordions, related perfumes |
| The House | `about.html` | Editorial about page: story, materials, stats, timeline |
| Journal | `journal.html` | Six notes, filterable by category |
| Article | `article.html?slug=cedar` | Long-form note rendered from the data file |
| Boutique | `contact.html` | Contact form with validation, hours, map placeholder, FAQ accordion |
| Bag | `cart.html` | Cart lines, quantity controls, shipping threshold, totals |
| Checkout | `checkout.html` | Demo checkout form, live order summary, confirmation screen |

## Structure

```
index.html  collection.html  product.html  about.html
journal.html  article.html  contact.html  cart.html  checkout.html
css/style.css      design tokens, shell, components, pages, responsive
js/data.js         house info, collections, 12 products, journal entries, press quotes
js/app.js          sidebar/topbar/footer shell, cart (localStorage), filtering,
                   quick view, search overlay, toasts, reveal animations, page renderers
```

## How it is put together

- **Shell injection.** `js/app.js` renders the sidebar, topbar, cart drawer, search overlay and
  footer on every page, and marks the active nav item from `<body data-page="...">`. Add a page
  by copying any HTML file and giving it the right `data-page`.
- **Bottle artwork is generated SVG.** `bottleSVG(product)` draws each bottle from the product's
  own palette — no bitmap assets, nothing to break, and every perfume gets its own photography
  treatment. Three variants power the product gallery.
- **Cart.** `Cart` in `js/app.js` keeps lines in `localStorage` under `azahar.cart.v1` and
  re-renders the badge, drawer, cart page and checkout summary on every change. It survives
  reloads and navigation between pages.
- **Filtering.** Family, sort and search state live in `initCollection()`; the family is written
  to the query string so `collection.html?family=bois` is linkable.
- **Motion.** IntersectionObserver reveals sections, with `prefers-reduced-motion` respected.

## What is mocked

- **No backend.** There is no server, database or API. Every perfume, price, journal entry and
  quote is invented for the demo and lives in `js/data.js`.
- **Checkout is a demo.** The form validates and shows a confirmation with an order number, then
  empties the bag. No payment is taken, no card field is enabled, nothing ships.
- **Contact form and newsletter** validate and show a toast. Nothing is sent anywhere.
- **Shipping and tax rules** are illustrative (free over 900 DH, otherwise 60 DH).
- **Map** is a CSS placeholder, not an embedded map.
- **Press quotes** are invented.

## Running it

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from disk works too, except that some browsers block
`localStorage` on `file://` — use a local server if the cart does not persist.
