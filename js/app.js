/* ============================================================
   AZAHAR — application layer
   Shell (sidebar, topbar, cart drawer), product art, cart state,
   filtering, quick view, reveal animations, toasts.
   ============================================================ */

/* ---------- tiny helpers ---------- */
const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const money = n => new Intl.NumberFormat("en-GB", { maximumFractionDigits: 0 }).format(n) + " DH";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const byId = id => PRODUCTS.find(p => p.id === id);
const collectionName = key => (COLLECTIONS.find(c => c.key === key) || {}).name || key;

/* ---------- icons ---------- */
const ICON = {
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 8h12l-1 12H7L6 8Z"/><path d="M9.5 8V6.5a2.5 2.5 0 0 1 5 0V8"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 12h14"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12.5l5 5L20 6.5"/></svg>'
};

/* ============================================================
   Bottle artwork — generated SVG so every product has its own
   "photograph" without shipping a single bitmap.
   ============================================================ */
function bottleSVG(p, opts = {}) {
  const { variant = 1, w = 640, h = 800, label = true, plate = true } = opts;
  const uid = `${p.id}-${variant}-${Math.random().toString(36).slice(2, 7)}`;
  const liquid = p.liquid || "#E8D6B0";
  const tilt = variant === 2 ? -8 : variant === 3 ? 6 : 0;
  const scale = variant === 3 ? 1.26 : variant === 2 ? 0.94 : 1;
  const shiftY = variant === 3 ? 54 : 0;

  const BODY = "M198 258 Q198 208 252 208 H388 Q442 208 442 258 V586 Q442 606 420 606 H220 Q198 606 198 586 Z";

  const labelEls = label ? `
    <g>
      <rect x="250" y="452" width="140" height="104" fill="#F7F1E4" fill-opacity=".88" stroke="#2A241C" stroke-opacity=".3"/>
      <text x="320" y="486" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif"
            font-size="24" letter-spacing="4.4" fill="#241E16" fill-opacity=".82">AZAHAR</text>
      <line x1="278" y1="497" x2="362" y2="497" stroke="#241E16" stroke-opacity=".3"/>
      <text x="320" y="519" text-anchor="middle" font-family="Jost, Helvetica, sans-serif"
            font-size="9.5" letter-spacing="2.6" fill="#241E16" fill-opacity=".72">${esc(p.name.toUpperCase())}</text>
      <text x="320" y="536" text-anchor="middle" font-family="Jost, Helvetica, sans-serif"
            font-size="7" letter-spacing="1.9" fill="#241E16" fill-opacity=".52">${esc(p.concentration.toUpperCase())}</text>
      <text x="320" y="549" text-anchor="middle" font-family="Jost, Helvetica, sans-serif"
            font-size="6.2" letter-spacing="1.6" fill="#241E16" fill-opacity=".42">50 ML · 1.7 FL OZ</text>
    </g>` : "";

  return `
<svg viewBox="0 0 640 800" width="${w}" height="${h}" role="img" aria-label="${esc(p.name)} bottle"
     xmlns="http://www.w3.org/2000/svg" class="bottle-art">
  <defs>
    <radialGradient id="bg-${uid}" cx="50%" cy="34%" r="66%">
      <stop offset="0%" stop-color="${p.color}" stop-opacity="1"/>
      <stop offset="52%" stop-color="${p.color}" stop-opacity="${plate ? ".72" : ".55"}"/>
      <stop offset="100%" stop-color="${p.accent}" stop-opacity="${plate ? ".38" : "0"}"/>
    </radialGradient>
    <linearGradient id="liq-${uid}" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0%" stop-color="${liquid}" stop-opacity=".98"/>
      <stop offset="42%" stop-color="${liquid}" stop-opacity=".9"/>
      <stop offset="78%" stop-color="${p.accent}" stop-opacity=".86"/>
      <stop offset="100%" stop-color="${p.accent}" stop-opacity=".98"/>
    </linearGradient>
    <linearGradient id="glass-${uid}" x1="0" y1="0" x2="1" y2="0.15">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".42"/>
      <stop offset="14%" stop-color="#ffffff" stop-opacity=".2"/>
      <stop offset="40%" stop-color="#ffffff" stop-opacity=".04"/>
      <stop offset="62%" stop-color="#ffffff" stop-opacity=".26"/>
      <stop offset="86%" stop-color="#1A1610" stop-opacity=".1"/>
      <stop offset="100%" stop-color="#1A1610" stop-opacity=".2"/>
    </linearGradient>
    <linearGradient id="cap-${uid}" x1="0" y1="0" x2="1" y2="0.6">
      <stop offset="0%" stop-color="#4A4237"/>
      <stop offset="26%" stop-color="#221E18"/>
      <stop offset="62%" stop-color="#0F0D0A"/>
      <stop offset="100%" stop-color="#332C24"/>
    </linearGradient>
    <linearGradient id="shine-${uid}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".9"/>
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="clip-${uid}"><path d="${BODY}"/></clipPath>
    <filter id="soft-${uid}" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="22"/>
    </filter>
    <filter id="grain-${uid}">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>

  <rect width="640" height="800" fill="url(#bg-${uid})"/>
  <ellipse cx="320" cy="678" rx="186" ry="40" fill="#231D15" opacity=".26" filter="url(#soft-${uid})"/>

  <g transform="translate(320 420) rotate(${tilt}) scale(${scale}) translate(-320 ${-420 + shiftY})">
    <rect x="268" y="98" width="104" height="76" rx="4" fill="url(#cap-${uid})"/>
    <rect x="268" y="98" width="104" height="8" rx="3" fill="#ffffff" opacity=".16"/>
    <rect x="268" y="166" width="104" height="5" fill="#C9A26B" opacity=".75"/>
    <rect x="292" y="170" width="56" height="40" fill="#EFE9DD" opacity=".9"/>
    <rect x="292" y="170" width="12" height="40" fill="#ffffff" opacity=".75"/>

    <path d="${BODY}" fill="#FBF8F2" fill-opacity=".62"/>
    <g clip-path="url(#clip-${uid})">
      <rect x="198" y="232" width="244" height="380" fill="url(#liq-${uid})"/>
      <rect x="198" y="232" width="244" height="6" fill="#ffffff" opacity=".42"/>
      <rect x="198" y="560" width="244" height="52" fill="#1A1610" opacity=".1"/>
      ${labelEls}
      <rect x="198" y="208" width="244" height="400" fill="url(#glass-${uid})"/>
      <rect x="216" y="238" width="9" height="330" rx="4.5" fill="url(#shine-${uid})" opacity=".85"/>
      <rect x="416" y="252" width="5" height="300" rx="2.5" fill="#ffffff" opacity=".3"/>
    </g>
    <path d="${BODY}" fill="none" stroke="#ffffff" stroke-opacity=".85" stroke-width="1.4"/>
    <path d="M198 258 Q198 208 252 208 H388 Q442 208 442 258" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1"/>
    <rect x="198" y="588" width="244" height="18" rx="6" fill="#231D15" opacity=".14"/>
  </g>

  ${plate ? `<rect width="640" height="800" filter="url(#grain-${uid})" opacity=".06" style="mix-blend-mode:multiply"/>` : ""}
</svg>`;
}

/* small square crop of the same art, used in lists and cart */
function bottleThumb(p) {
  return `<span class="thumb" style="--tint:${p.color}">${bottleSVG(p, { w: 200, h: 200, label: false })}</span>`;
}

/* ============================================================
   Cart — localStorage backed
   ============================================================ */
const CART_KEY = "azahar.cart.v1";
const Cart = {
  read() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(raw) ? raw.filter(l => byId(l.id)) : [];
    } catch (e) { return []; }
  },
  write(lines) {
    localStorage.setItem(CART_KEY, JSON.stringify(lines));
    Cart.paint();
    document.dispatchEvent(new CustomEvent("cart:change", { detail: lines }));
  },
  add(id, ml, qty = 1) {
    const p = byId(id); if (!p) return;
    const lines = Cart.read();
    const hit = lines.find(l => l.id === id && l.ml === ml);
    if (hit) hit.qty += qty; else lines.push({ id, ml, qty });
    Cart.write(lines);
    toast(`${p.name} · ${ml} ml added`);
  },
  setQty(index, qty) {
    const lines = Cart.read();
    if (!lines[index]) return;
    if (qty <= 0) lines.splice(index, 1); else lines[index].qty = qty;
    Cart.write(lines);
  },
  remove(index) {
    const lines = Cart.read(); lines.splice(index, 1); Cart.write(lines);
  },
  clear() { Cart.write([]); },
  count() { return Cart.read().reduce((n, l) => n + l.qty, 0); },
  lines() {
    return Cart.read().map(l => {
      const p = byId(l.id);
      const size = p.sizes.find(s => s.ml === l.ml) || p.sizes[0];
      return { ...l, product: p, unit: size.price, total: size.price * l.qty };
    });
  },
  subtotal() { return Cart.lines().reduce((n, l) => n + l.total, 0); },
  paint() {
    const n = Cart.count();
    $$("[data-cart-count]").forEach(el => {
      el.textContent = n;
      el.classList.toggle("is-empty", n === 0);
    });
    const body = $("#cartDrawerBody");
    if (body) body.innerHTML = cartDrawerMarkup();
    const page = $("#cartPage");
    if (page) renderCartPage();
    const sum = $("#orderSummary");
    if (sum) renderOrderSummary();
  }
};

function cartDrawerMarkup() {
  const lines = Cart.lines();
  if (!lines.length) {
    return `<div class="cart-empty">
      <p class="eyebrow">Nothing here yet</p>
      <p>The bag is empty. Start with a sample set, or the signature.</p>
      <a class="btn-ink" href="collection.html">Browse the collection</a>
    </div>`;
  }
  return `
    <ul class="cart-lines">
      ${lines.map((l, i) => `
        <li class="cart-line">
          ${bottleThumb(l.product)}
          <div class="cart-line__info">
            <a href="product.html?id=${l.id}" class="cart-line__name">${esc(l.product.name)}</a>
            <p class="cart-line__meta">${l.ml} ml · ${esc(l.product.concentration)}</p>
            <div class="qty" data-qty-index="${i}">
              <button class="qty__btn" data-qty="-1" aria-label="Decrease">${ICON.minus}</button>
              <span>${l.qty}</span>
              <button class="qty__btn" data-qty="1" aria-label="Increase">${ICON.plus}</button>
            </div>
          </div>
          <div class="cart-line__price">${money(l.total)}</div>
        </li>`).join("")}
    </ul>
    <div class="cart-foot">
      <div class="cart-total"><span>Subtotal</span><strong>${money(Cart.subtotal())}</strong></div>
      <p class="cart-note">Shipping and taxes calculated at checkout. Samples included with every order.</p>
      <a class="btn-ink btn-ink--wide" href="checkout.html">Checkout</a>
      <a class="link-quiet" href="cart.html">View bag</a>
    </div>`;
}

/* ============================================================
   Shell — sidebar, topbar, drawer, footer
   ============================================================ */
const NAV = [
  { key: "home", label: "Home", href: "index.html" },
  { key: "collection", label: "Collection", href: "collection.html" },
  { key: "product", label: "Product", href: "product.html?id=zahra", parent: "collection" },
  { key: "about", label: "The House", href: "about.html" },
  { key: "journal", label: "Journal", href: "journal.html" },
  { key: "contact", label: "Boutique", href: "contact.html" },
  { key: "cart", label: "Bag", href: "cart.html" },
  { key: "checkout", label: "Checkout", href: "checkout.html" }
];

function shellMarkup(active) {
  const links = NAV.map((n, i) => {
    const on = n.key === active || n.parent === active;
    return `<li><a class="nav-link${on ? " is-active" : ""}${n.parent ? " nav-link--sub" : ""}" href="${n.href}">
      <span class="nav-num">${String(i + 1).padStart(2, "0")}</span>
      <span class="nav-label">${n.label}</span>
    </a></li>`;
  }).join("");

  const sidebar = `
    <aside class="sidebar" id="sidebar">
      <a class="brand" href="index.html" aria-label="Azahar home">
        <span class="brand__mark">${ICON.monogram || ""}
          <svg viewBox="0 0 40 40" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1">
            <circle cx="20" cy="20" r="13.5"/><path d="M20 6.5v27M6.5 20h27" opacity=".45"/>
          </svg>
        </span>
        <span class="brand__word">AZAHAR</span>
        <span class="brand__sub">${HOUSE.tagline}</span>
      </a>

      <nav class="nav" aria-label="Main">
        <p class="nav-heading">Index</p>
        <ul>${links}</ul>
      </nav>

      <div class="sidebar__note">
        <p>Not sure where to start? Five 2&nbsp;ml samples, posted anywhere in Morocco.</p>
        <a class="link-underline" href="contact.html">Request samples</a>
      </div>

      <div class="sidebar__foot">
        <div class="sidebar__collections">
          <p class="nav-heading">Collections</p>
          ${COLLECTIONS.map(c => `<a class="chip-link" href="collection.html?family=${c.key}">${c.name}</a>`).join("")}
        </div>
        <div class="sidebar__socials">
          ${HOUSE.socials.map(s => `<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <p class="sidebar__est">${HOUSE.est} · Casablanca</p>
      </div>
    </aside>`;

  const drawer = `
    <div class="offcanvas offcanvas-start drawer" tabindex="-1" id="navDrawer" aria-labelledby="navDrawerLabel">
      <div class="offcanvas-header">
        <span class="drawer__title" id="navDrawerLabel">AZAHAR</span>
        <button type="button" class="icon-btn" data-bs-dismiss="offcanvas" aria-label="Close">${ICON.close}</button>
      </div>
      <div class="offcanvas-body">
        <ul class="nav-drawer">${links}</ul>
        <div class="sidebar__collections">
          <p class="nav-heading">Collections</p>
          ${COLLECTIONS.map(c => `<a class="chip-link" href="collection.html?family=${c.key}">${c.name}</a>`).join("")}
        </div>
      </div>
    </div>`;

  const topbar = `
    <header class="topbar">
      <button class="icon-btn topbar__menu" data-bs-toggle="offcanvas" data-bs-target="#navDrawer" aria-label="Open menu">
        ${ICON.menu}
      </button>
      <span class="topbar__label" id="topbarLabel">Five samples with every order · Shipping across Morocco</span>
      <div class="topbar__right">
        <button class="icon-btn" id="searchToggle" aria-label="Search">${ICON.search}</button>
        <button class="icon-btn cart-btn" data-bs-toggle="offcanvas" data-bs-target="#cartDrawer" aria-label="Open bag">
          ${ICON.bag}<span class="cart-count" data-cart-count>0</span>
        </button>
      </div>
    </header>`;

  const cartDrawer = `
    <div class="offcanvas offcanvas-end drawer drawer--cart" tabindex="-1" id="cartDrawer" aria-labelledby="cartDrawerLabel">
      <div class="offcanvas-header">
        <span class="drawer__title" id="cartDrawerLabel">Your bag</span>
        <button type="button" class="icon-btn" data-bs-dismiss="offcanvas" aria-label="Close">${ICON.close}</button>
      </div>
      <div class="offcanvas-body" id="cartDrawerBody"></div>
    </div>`;

  const search = `
    <div class="searchpanel" id="searchPanel" aria-hidden="true">
      <div class="searchpanel__inner">
        <div class="searchpanel__bar">
          <span class="searchpanel__icon">${ICON.search}</span>
          <input type="search" id="searchInput" placeholder="Search perfumes, notes, families" autocomplete="off" aria-label="Search">
          <button class="icon-btn" id="searchClose" aria-label="Close search">${ICON.close}</button>
        </div>
        <div class="searchpanel__results" id="searchResults"></div>
      </div>
    </div>`;

  const footer = `
    <footer class="sitefoot">
      <div class="sitefoot__grid">
        <div>
          <p class="wordmark-sm">AZAHAR</p>
          <p class="sitefoot__copy">A small perfume house in Casablanca. Twelve perfumes, made slowly, sold mostly as samples.</p>
        </div>
        <div>
          <p class="nav-heading">Shop</p>
          <a href="collection.html">All perfumes</a>
          <a href="collection.html?family=fleurs">Les Fleurs</a>
          <a href="collection.html?family=bois">Les Bois</a>
          <a href="collection.html?family=epices">Les Épices</a>
        </div>
        <div>
          <p class="nav-heading">House</p>
          <a href="about.html">About</a>
          <a href="journal.html">Journal</a>
          <a href="contact.html">Boutique &amp; contact</a>
          <a href="cart.html">Your bag</a>
        </div>
        <div>
          <p class="nav-heading">Contact</p>
          <a href="mailto:${HOUSE.email}">${HOUSE.email}</a>
          <a href="tel:+212522001624">${HOUSE.phone}</a>
          <p class="sitefoot__small">${HOUSE.address}</p>
        </div>
      </div>
      <div class="sitefoot__base">
        <span>© ${new Date().getFullYear()} ${HOUSE.name}</span>
        <span>Demo project — products, prices and checkout are illustrative.</span>
      </div>
    </footer>`;
  return { sidebar, drawer, topbar, cartDrawer, search, footer };
}

function mountShell() {
  const active = document.body.dataset.page || "home";
  const s = shellMarkup(active);
  const sidebarSlot = $("#sidebarSlot");
  if (sidebarSlot) sidebarSlot.outerHTML = s.sidebar;
  else document.body.insertAdjacentHTML("afterbegin", s.sidebar);
  const main = $("#main") || document.body;
  main.insertAdjacentHTML("afterbegin", s.topbar);
  document.body.insertAdjacentHTML("beforeend", s.drawer + s.cartDrawer + s.search + s.footer);
  Cart.paint();
  wireSearch();
}

/* ============================================================
   Search overlay
   ============================================================ */
function wireSearch() {
  const panel = $("#searchPanel"), input = $("#searchInput"), results = $("#searchResults");
  if (!panel) return;
  const open = () => {
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    setTimeout(() => input.focus(), 60);
  };
  const close = () => { panel.classList.remove("is-open"); panel.setAttribute("aria-hidden", "true"); };

  const render = q => {
    const term = q.trim().toLowerCase();
    if (!term) {
      results.innerHTML = `<p class="search-hint">Try “orange blossom”, “cedar”, “amber”, or a name like Zahra.</p>`;
      return;
    }
    const hits = PRODUCTS.filter(p =>
      [p.name, p.family, p.concentration, p.mood, collectionName(p.collection),
       ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(" ").toLowerCase().includes(term)
    );
    results.innerHTML = hits.length
      ? hits.map(p => `<a class="search-hit" href="product.html?id=${p.id}">
            ${bottleThumb(p)}
            <span><strong>${esc(p.name)}</strong><em>${esc(p.family)} · ${money(p.price)}</em></span>
            <span class="search-hit__arrow">${ICON.arrow}</span>
          </a>`).join("")
      : `<p class="search-hint">No perfume matches “${esc(q)}”.</p>`;
  };

  $("#searchToggle")?.addEventListener("click", open);
  $("#searchClose")?.addEventListener("click", close);
  panel.addEventListener("click", e => { if (e.target === panel) close(); });
  input.addEventListener("input", e => render(e.target.value));
  render("");
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") close();
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault(); open();
    }
  });
}

/* ============================================================
   Toasts
   ============================================================ */
function toast(msg) {
  let host = $("#toastHost");
  if (!host) {
    host = document.createElement("div");
    host.id = "toastHost";
    host.className = "toast-host";
    document.body.appendChild(host);
  }
  const el = document.createElement("div");
  el.className = "toast-item";
  el.innerHTML = `<span class="toast-item__icon">${ICON.check}</span><span>${esc(msg)}</span>`;
  host.appendChild(el);
  requestAnimationFrame(() => el.classList.add("in"));
  setTimeout(() => { el.classList.remove("in"); setTimeout(() => el.remove(), 400); }, 2600);
}

/* ============================================================
   Reveal on scroll
   ============================================================ */
function wireReveal() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window) || !els.length) { els.forEach(e => e.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  els.forEach(el => io.observe(el));
}

/* ============================================================
   Product card + quick view
   ============================================================ */
function productCard(p, i = 0) {
  return `
  <article class="pcard reveal" style="transition-delay:${Math.min(i * 60, 360)}ms">
    <a class="pcard__media" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">
      ${bottleSVG(p)}
      ${p.badge ? `<span class="pcard__badge">${esc(p.badge)}</span>` : ""}
      <span class="pcard__hint">${ICON.eye}<span>Quick view</span></span>
    </a>
    <div class="pcard__body">
      <div class="pcard__row">
        <h3 class="pcard__name"><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
        <span class="pcard__price">${money(p.price)}</span>
      </div>
      <p class="pcard__meta">${esc(p.family)} · ${esc(p.concentration)}</p>
      <p class="pcard__notes">${esc(p.notes.top[0])}, ${esc(p.notes.heart[0])}, ${esc(p.notes.base[0])}</p>
      <div class="pcard__actions">
        <button class="link-underline" data-quickview="${p.id}">Quick view</button>
        <button class="link-underline" data-add="${p.id}">Add to bag</button>
      </div>
    </div>
  </article>`;
}

function quickViewMarkup(p) {
  return `
  <div class="modal fade qv" id="quickView" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content">
        <button class="icon-btn qv__close" data-bs-dismiss="modal" aria-label="Close">${ICON.close}</button>
        <div class="qv__grid">
          <div class="qv__media">${bottleSVG(p)}</div>
          <div class="qv__body">
            <p class="eyebrow">${esc(collectionName(p.collection))} · ${esc(p.family)}</p>
            <h2 class="qv__name">${esc(p.name)}</h2>
            <p class="qv__mood">${esc(p.mood)}</p>
            <p class="qv__price" data-qv-price>${money(p.price)}</p>
            <div class="sizes" data-qv-sizes>
              ${p.sizes.map((s, i) => `<button class="size${i === 1 || p.sizes.length === 1 ? " is-on" : ""}" data-ml="${s.ml}">${s.ml} ml<em>${money(s.price)}</em></button>`).join("")}
            </div>
            <ul class="notes-mini">
              <li><span>Top</span>${p.notes.top.join(" · ")}</li>
              <li><span>Heart</span>${p.notes.heart.join(" · ")}</li>
              <li><span>Base</span>${p.notes.base.join(" · ")}</li>
            </ul>
            <div class="qv__actions">
              <button class="btn-ink" data-qv-add>Add to bag</button>
              <a class="link-quiet" href="product.html?id=${p.id}">Full details</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function openQuickView(id) {
  const p = byId(id); if (!p || !window.bootstrap) return;
  $("#quickView")?.remove();
  document.body.insertAdjacentHTML("beforeend", quickViewMarkup(p));
  const modalEl = $("#quickView");
  const modal = new bootstrap.Modal(modalEl);
  let ml = (p.sizes.find(s => s.ml === 50) || p.sizes[0]).ml;
  const sync = () => {
    const size = p.sizes.find(s => s.ml === ml) || p.sizes[0];
    $("[data-qv-price]", modalEl).textContent = money(size.price);
  };
  modalEl.addEventListener("click", e => {
    const sizeBtn = e.target.closest(".size");
    if (sizeBtn) {
      $$(".size", modalEl).forEach(b => b.classList.remove("is-on"));
      sizeBtn.classList.add("is-on");
      ml = Number(sizeBtn.dataset.ml); sync();
    }
    if (e.target.closest("[data-qv-add]")) { Cart.add(p.id, ml); modal.hide(); }
  });
  modalEl.addEventListener("hidden.bs.modal", () => modalEl.remove());
  sync();
  modal.show();
}

/* global delegation for cards anywhere on the site */
document.addEventListener("click", e => {
  const add = e.target.closest("[data-add]");
  if (add) {
    const p = byId(add.dataset.add);
    if (p) Cart.add(p.id, (p.sizes.find(s => s.ml === 50) || p.sizes[0]).ml);
    return;
  }
  const qv = e.target.closest("[data-quickview]");
  if (qv) { openQuickView(qv.dataset.quickview); return; }
  const qtyBtn = e.target.closest("[data-qty]");
  if (qtyBtn) {
    const wrap = qtyBtn.closest("[data-qty-index]");
    const idx = Number(wrap.dataset.qtyIndex);
    const lines = Cart.read();
    Cart.setQty(idx, (lines[idx]?.qty || 0) + Number(qtyBtn.dataset.qty));
  }
});

/* ============================================================
   Cart page
   ============================================================ */
function renderCartPage() {
  const host = $("#cartPage"); if (!host) return;
  const lines = Cart.lines();
  if (!lines.length) {
    host.innerHTML = `<div class="empty-state">
      <p class="eyebrow">Empty</p>
      <h2>Your bag is empty.</h2>
      <p>Start with the signature, or build a sample set and find the one that fits.</p>
      <a class="btn-ink" href="collection.html">Browse the collection</a>
    </div>`;
    return;
  }
  host.innerHTML = `
    <div class="cartpage">
      <ul class="cartpage__lines">
        ${lines.map((l, i) => `
          <li class="cartpage__line">
            <a href="product.html?id=${l.id}" class="cartpage__media">${bottleSVG(l.product)}</a>
            <div>
              <h3><a href="product.html?id=${l.id}">${esc(l.product.name)}</a></h3>
              <p class="cart-line__meta">${esc(l.product.concentration)} · ${l.ml} ml</p>
              <p class="cart-line__meta">${esc(l.product.notes.top[0])}, ${esc(l.product.notes.base[0])}</p>
              <div class="qty" data-qty-index="${i}">
                <button class="qty__btn" data-qty="-1" aria-label="Decrease">${ICON.minus}</button>
                <span>${l.qty}</span>
                <button class="qty__btn" data-qty="1" aria-label="Increase">${ICON.plus}</button>
              </div>
            </div>
            <div class="cartpage__price">
              <strong>${money(l.total)}</strong>
              <button class="link-quiet" data-remove="${i}">Remove</button>
            </div>
          </li>`).join("")}
      </ul>
      <aside class="cartpage__aside">
        <div class="summary">
          <p class="eyebrow">Summary</p>
          <div class="summary__row"><span>Subtotal</span><span>${money(Cart.subtotal())}</span></div>
          <div class="summary__row"><span>Shipping</span><span>${Cart.subtotal() >= 900 ? "Free" : money(60)}</span></div>
          <div class="summary__row summary__row--total"><span>Total</span><strong>${money(Cart.subtotal() + (Cart.subtotal() >= 900 ? 0 : 60))}</strong></div>
          <a class="btn-ink btn-ink--wide" href="checkout.html">Continue to checkout</a>
          <a class="link-quiet" href="collection.html">Keep browsing</a>
        </div>
      </aside>
    </div>`;

  $$("[data-remove]", host).forEach(b => b.addEventListener("click", () => Cart.remove(Number(b.dataset.remove))));
}

/* ============================================================
   Checkout summary
   ============================================================ */
function renderOrderSummary() {
  const host = $("#orderSummary"); if (!host) return;
  const lines = Cart.lines();
  const sub = Cart.subtotal();
  const ship = sub >= 900 || sub === 0 ? 0 : 60;
  host.innerHTML = `
    <p class="eyebrow">Order</p>
    ${lines.length ? `<ul class="osum">${lines.map(l => `
      <li>${bottleThumb(l.product)}
        <span>${esc(l.product.name)}<em>${l.ml} ml × ${l.qty}</em></span>
        <b>${money(l.total)}</b>
      </li>`).join("")}</ul>` : `<p class="cart-note">Nothing in the bag yet.</p>`}
    <div class="summary__row"><span>Subtotal</span><span>${money(sub)}</span></div>
    <div class="summary__row"><span>Shipping</span><span>${ship ? money(ship) : "Free"}</span></div>
    <div class="summary__row"><span>Tax</span><span>Included</span></div>
    <div class="summary__row summary__row--total"><span>Total</span><strong>${money(sub + ship)}</strong></div>`;
}

/* ============================================================
   Collection page
   ============================================================ */
function initCollection() {
  const grid = $("#collectionGrid"); if (!grid) return;
  const params = new URLSearchParams(location.search);
  const state = {
    family: params.get("family") || "all",
    sort: "featured",
    q: ""
  };

  const countEl = $("#collectionCount");
  const emptyEl = $("#collectionEmpty");

  const apply = () => {
    let list = PRODUCTS.slice();
    if (state.family !== "all") list = list.filter(p => p.collection === state.family);
    if (state.q.trim()) {
      const t = state.q.trim().toLowerCase();
      list = list.filter(p => [p.name, p.family, p.mood, ...p.notes.top, ...p.notes.heart, ...p.notes.base]
        .join(" ").toLowerCase().includes(t));
    }
    const sorters = {
      featured: (a, b) => b.rating * 10 + b.reviews / 100 - (a.rating * 10 + a.reviews / 100),
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      name: (a, b) => a.name.localeCompare(b.name),
      newest: (a, b) => b.year - a.year
    };
    list.sort(sorters[state.sort] || sorters.featured);

    grid.innerHTML = list.map((p, i) => productCard(p, i)).join("");
    if (countEl) countEl.textContent = `${list.length} perfume${list.length === 1 ? "" : "s"}`;
    if (emptyEl) emptyEl.hidden = list.length > 0;
    wireReveal();
    $$(".filter-btn").forEach(b => b.classList.toggle("is-on", b.dataset.family === state.family));
    const url = new URL(location.href);
    if (state.family === "all") url.searchParams.delete("family"); else url.searchParams.set("family", state.family);
    history.replaceState(null, "", url);
  };

  $$(".filter-btn").forEach(b => b.addEventListener("click", () => { state.family = b.dataset.family; apply(); }));
  $("#collectionSort")?.addEventListener("change", e => { state.sort = e.target.value; apply(); });
  $("#collectionSearch")?.addEventListener("input", e => { state.q = e.target.value; apply(); });
  apply();
}

/* ============================================================
   Product detail page
   ============================================================ */
function initProduct() {
  const host = $("#productDetail"); if (!host) return;
  const id = new URLSearchParams(location.search).get("id") || PRODUCTS[0].id;
  const p = byId(id) || PRODUCTS[0];
  document.title = `${p.name} — AZAHAR`;

  let ml = (p.sizes.find(s => s.ml === 50) || p.sizes[0]).ml;
  let qty = 1;

  const meter = (label, v) => `
    <div class="meter">
      <span class="meter__label">${label}</span>
      <span class="meter__track">${[1,2,3,4,5].map(n => `<i class="${n <= v ? "on" : ""}"></i>`).join("")}</span>
    </div>`;

  host.innerHTML = `
    <div class="pdp">
      <div class="pdp__gallery">
        <div class="pdp__stage" id="pdpStage">${bottleSVG(p, { variant: 1 })}</div>
        <div class="pdp__thumbs">
          ${[1, 2, 3].map(v => `<button class="pdp__thumb${v === 1 ? " is-on" : ""}" data-variant="${v}">${bottleSVG(p, { variant: v, label: v === 3 })}</button>`).join("")}
        </div>
      </div>

      <div class="pdp__info">
        <nav class="crumbs"><a href="collection.html">Collection</a><span>/</span><a href="collection.html?family=${p.collection}">${esc(collectionName(p.collection))}</a><span>/</span><em>${esc(p.name)}</em></nav>
        <h1 class="pdp__name">${esc(p.name)}</h1>
        <p class="pdp__mood">${esc(p.mood)}</p>
        <div class="pdp__meta">
          <span>${esc(p.family)}</span><span>·</span><span>${esc(p.concentration)}</span><span>·</span>
          <span>★ ${p.rating} <em>(${p.reviews})</em></span>
        </div>
        <p class="pdp__price" id="pdpPrice">${money((p.sizes.find(s => s.ml === ml) || p.sizes[0]).price)}</p>

        <div class="sizes" id="pdpSizes">
          ${p.sizes.map(s => `<button class="size${s.ml === ml ? " is-on" : ""}" data-ml="${s.ml}">${s.ml} ml<em>${money(s.price)}</em></button>`).join("")}
        </div>

        <div class="pdp__buy">
          <div class="qty qty--lg" id="pdpQty">
            <button class="qty__btn" data-step="-1" aria-label="Decrease">${ICON.minus}</button>
            <span id="pdpQtyVal">1</span>
            <button class="qty__btn" data-step="1" aria-label="Increase">${ICON.plus}</button>
          </div>
          <button class="btn-ink btn-ink--grow" id="pdpAdd">Add to bag</button>
        </div>

        <p class="pdp__ship">Free shipping over 900 DH · 5 samples with every order · 30-day returns</p>

        <div class="accordion pdp__acc" id="pdpAcc">
          <div class="accordion-item">
            <h2 class="accordion-header"><button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#accNotes">Composition</button></h2>
            <div id="accNotes" class="accordion-collapse collapse show" data-bs-parent="#pdpAcc">
              <div class="accordion-body">
                <ul class="notes-list">
                  <li><span>Top</span><p>${p.notes.top.join(" · ")}</p></li>
                  <li><span>Heart</span><p>${p.notes.heart.join(" · ")}</p></li>
                  <li><span>Base</span><p>${p.notes.base.join(" · ")}</p></li>
                </ul>
                <div class="meters">
                  ${meter("Sillage", p.intensity.sillage)}
                  ${meter("Longevity", p.intensity.longevity)}
                  ${meter("Warmth", p.intensity.warmth)}
                </div>
              </div>
            </div>
          </div>
          <div class="accordion-item">
            <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accStory">The story</button></h2>
            <div id="accStory" class="accordion-collapse collapse" data-bs-parent="#pdpAcc">
              <div class="accordion-body"><p>${esc(p.story)}</p></div>
            </div>
          </div>
          <div class="accordion-item">
            <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#accCare">Wearing &amp; care</button></h2>
            <div id="accCare" class="accordion-collapse collapse" data-bs-parent="#pdpAcc">
              <div class="accordion-body">
                <p>Two sprays on warm skin, one on fabric. Keep the bottle out of direct light and away from heat. A perfume kept on a sunny shelf will change within two summers.</p>
                <p>Anosmia to your own perfume after a few weeks is normal. Ask someone you trust before spraying more.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  /* gallery */
  $$("[data-variant]").forEach(b => b.addEventListener("click", () => {
    $$(".pdp__thumb").forEach(t => t.classList.remove("is-on"));
    b.classList.add("is-on");
    $("#pdpStage").innerHTML = bottleSVG(p, { variant: Number(b.dataset.variant), label: Number(b.dataset.variant) === 3 });
  }));

  /* size + qty */
  const syncPrice = () => {
    const size = p.sizes.find(s => s.ml === ml) || p.sizes[0];
    $("#pdpPrice").textContent = money(size.price);
  };
  $$("#pdpSizes .size").forEach(b => b.addEventListener("click", () => {
    $$("#pdpSizes .size").forEach(x => x.classList.remove("is-on"));
    b.classList.add("is-on"); ml = Number(b.dataset.ml); syncPrice();
  }));
  $$("#pdpQty .qty__btn").forEach(b => b.addEventListener("click", () => {
    qty = Math.max(1, Math.min(9, qty + Number(b.dataset.step)));
    $("#pdpQtyVal").textContent = qty;
  }));
  $("#pdpAdd").addEventListener("click", () => Cart.add(p.id, ml, qty));

  /* related */
  const pool = PRODUCTS.filter(x => x.id !== p.id);
  const rel = [
    ...pool.filter(x => x.collection !== p.collection).sort((a, b) => b.rating - a.rating).slice(0, 2),
    ...pool.filter(x => x.collection === p.collection).sort((a, b) => b.rating - a.rating)
  ].slice(0, 3);
  const relHost = $("#relatedGrid");
  if (relHost) relHost.innerHTML = rel.map((x, i) => productCard(x, i)).join("");
  wireReveal();
}

/* ============================================================
   Journal
   ============================================================ */
const JOURNAL_ART = {
  blossom: `<svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="jg1" cx="30%" cy="30%"><stop offset="0" stop-color="#F7E6CC"/><stop offset="1" stop-color="#C98F5E"/></radialGradient></defs><rect width="800" height="520" fill="url(#jg1)"/><g fill="#FFF8EC" opacity=".85"><circle cx="220" cy="200" r="26"/><circle cx="300" cy="150" r="18"/><circle cx="380" cy="240" r="30"/><circle cx="480" cy="170" r="14"/><circle cx="560" cy="260" r="22"/><circle cx="640" cy="200" r="16"/><circle cx="150" cy="320" r="12"/></g><path d="M0 420c160-60 320-40 480 10s240 30 320-10v100H0Z" fill="#8A5A33" opacity=".25"/></svg>`,
  wood: `<svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="jg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B9A98C"/><stop offset="1" stop-color="#5A4630"/></linearGradient></defs><rect width="800" height="520" fill="url(#jg2)"/><g stroke="#2E2318" stroke-opacity=".35" stroke-width="3"><path d="M0 120h800M0 190h800M0 260h800M0 330h800M0 400h800"/></g><g fill="#2E2318" opacity=".25"><rect x="90" y="150" width="220" height="90" rx="3"/><rect x="420" y="230" width="260" height="110" rx="3"/></g></svg>`,
  bottle: `<svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="jg3" cx="50%" cy="40%"><stop offset="0" stop-color="#EDE6DA"/><stop offset="1" stop-color="#B0A694"/></radialGradient></defs><rect width="800" height="520" fill="url(#jg3)"/><rect x="330" y="150" width="140" height="250" rx="10" fill="#FBF9F5" opacity=".7" stroke="#fff" stroke-opacity=".6"/><rect x="352" y="200" width="96" height="180" rx="6" fill="#D9B487"/><rect x="360" y="96" width="80" height="58" rx="4" fill="#1D1A15"/></svg>`,
  smoke: `<svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="jg4" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3A342B"/><stop offset="1" stop-color="#8E7B6A"/></linearGradient></defs><rect width="800" height="520" fill="url(#jg4)"/><g fill="none" stroke="#F0E6D6" stroke-opacity=".3" stroke-width="2"><path d="M200 470c40-90 120-120 90-210s40-140 90-150"/><path d="M420 470c60-70 10-140 70-200s60-110 30-160"/><path d="M600 470c-30-80 30-130-10-200s10-100 40-120"/></g></svg>`,
  room: `<svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="jg5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EFE7D8"/><stop offset="1" stop-color="#CBBFA8"/></linearGradient></defs><rect width="800" height="520" fill="url(#jg5)"/><rect x="120" y="250" width="560" height="20" fill="#6B5232" opacity=".5"/><rect x="150" y="270" width="14" height="170" fill="#6B5232" opacity=".4"/><rect x="636" y="270" width="14" height="170" fill="#6B5232" opacity=".4"/><g fill="#2E2318" opacity=".18"><rect x="250" y="200" width="30" height="50"/><rect x="330" y="190" width="30" height="60"/><rect x="410" y="205" width="30" height="45"/><rect x="490" y="195" width="30" height="55"/></g></svg>`,
  vials: `<svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="jg6" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F2EADC"/><stop offset="1" stop-color="#CDBFA6"/></linearGradient></defs><rect width="800" height="520" fill="url(#jg6)"/><g>${[0,1,2,3,4].map(i => `<g transform="translate(${200 + i * 90} 210)"><rect x="0" y="0" width="46" height="150" rx="6" fill="#FBF9F5" opacity=".85" stroke="#fff"/><rect x="4" y="60" width="38" height="86" rx="4" fill="${["#E9C79C","#CBD9D8","#C4703A","#C6D3A6","#EBB9AC"][i]}"/><rect x="12" y="-22" width="22" height="26" rx="2" fill="#1D1A15"/></g>`).join("")}</g></svg>`
};

function journalCard(a, i = 0) {
  return `
  <article class="jcard reveal" style="transition-delay:${Math.min(i * 70, 350)}ms">
    <a class="jcard__media" href="article.html?slug=${a.slug}">${JOURNAL_ART[a.image] || JOURNAL_ART.bottle}</a>
    <div class="jcard__body">
      <p class="eyebrow">${esc(a.kicker)} · ${a.read}</p>
      <h3><a href="article.html?slug=${a.slug}">${esc(a.title)}</a></h3>
      <p>${esc(a.excerpt)}</p>
      <a class="link-underline" href="article.html?slug=${a.slug}">Read the note</a>
    </div>
  </article>`;
}

function initJournal() {
  const host = $("#journalGrid"); if (!host) return;
  const cats = ["all", ...new Set(JOURNAL.map(a => a.kicker))];
  const bar = $("#journalFilters");
  if (bar) {
    bar.innerHTML = cats.map((c, i) => `<button class="filter-btn${i === 0 ? " is-on" : ""}" data-cat="${esc(c)}">${c === "all" ? "Everything" : esc(c)}</button>`).join("");
    bar.addEventListener("click", e => {
      const b = e.target.closest(".filter-btn"); if (!b) return;
      $$(".filter-btn", bar).forEach(x => x.classList.remove("is-on")); b.classList.add("is-on");
      const cat = b.dataset.cat;
      const list = cat === "all" ? JOURNAL : JOURNAL.filter(a => a.kicker === cat);
      host.innerHTML = list.map((a, i) => journalCard(a, i)).join("");
      wireReveal();
    });
  }
  host.innerHTML = JOURNAL.map((a, i) => journalCard(a, i)).join("");
}

function initArticle() {
  const host = $("#articleBody"); if (!host) return;
  const slug = new URLSearchParams(location.search).get("slug");
  const a = JOURNAL.find(x => x.slug === slug) || JOURNAL[0];
  document.title = `${a.title} — AZAHAR Journal`;
  $("#articleHero").innerHTML = JOURNAL_ART[a.image] || JOURNAL_ART.bottle;
  $("#articleKicker").textContent = `${a.kicker} · ${new Date(a.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}`;
  $("#articleTitle").textContent = a.title;
  $("#articleRead").textContent = `${a.read} read`;
  host.innerHTML = a.body.map(p => `<p>${esc(p)}</p>`).join("");
  const more = JOURNAL.filter(x => x.slug !== a.slug).slice(0, 3);
  $("#articleMore").innerHTML = more.map((x, i) => journalCard(x, i)).join("");
}

/* ============================================================
   Checkout (mock)
   ============================================================ */
function initCheckout() {
  const form = $("#checkoutForm"); if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    if (!Cart.count()) { toast("Your bag is empty"); return; }
    const num = "AZ-" + String(Math.floor(100000 + Math.random() * 899999));
    const lines = Cart.lines();
    Cart.clear();
    $("#checkoutBody").innerHTML = `
      <div class="confirm">
        <span class="confirm__mark">${ICON.check}</span>
        <p class="eyebrow">Demo order placed</p>
        <h1>Thank you.</h1>
        <p class="confirm__num">Order ${num}</p>
        <p>This is a demonstration checkout: no payment was taken and nothing will ship. In a live shop you would now get a confirmation email and a tracking link.</p>
        <ul class="osum">${lines.map(l => `<li>${bottleThumb(l.product)}<span>${esc(l.product.name)}<em>${l.ml} ml × ${l.qty}</em></span><b>${money(l.total)}</b></li>`).join("")}</ul>
        <a class="btn-ink" href="collection.html">Back to the collection</a>
      </div>`;
  });
}

/* ============================================================
   Contact form (mock)
   ============================================================ */
function initContact() {
  const form = $("#contactForm"); if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
    form.reset(); form.classList.remove("was-validated");
    toast("Message sent — we reply within two working days");
  });
}

/* ============================================================
   Newsletter
   ============================================================ */
function initNewsletter() {
  $$("[data-newsletter]").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const input = form.querySelector("input");
      if (!input.value.includes("@")) { toast("That email looks incomplete"); return; }
      input.value = ""; toast("You're on the list — notes, not offers");
    });
  });
}

/* ============================================================
   Boot
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  mountShell();
  wireReveal();
  initCollection();
  initProduct();
  initJournal();
  initArticle();
  initCheckout();
  initContact();
  initNewsletter();
  renderCartPage();
  renderOrderSummary();
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
});
