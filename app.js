import {
  renderShippingPage,
  renderReturnsPage,
  renderSizeGuidePage,
  renderFaqsPage,
  bindInfoPageAccordions
} from "./infoPages.js";

const app = document.getElementById("app");
const nav = document.getElementById("nav");

const CATEGORIES = [
  { slug: "denim", label: "Denim" },
  { slug: "shirts", label: "Shirts" },
  { slug: "jackets", label: "Jackets" },
  { slug: "cargos", label: "Cargos" },
  { slug: "pants", label: "Pants" },
];

let products = [];
const byHandle = new Map();

const inr = (n) => "₹" + n.toLocaleString("en-IN");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Product hover animation toggle
const ENABLE_PRODUCT_HOVER_ANIMATION = false;
window.ENABLE_PRODUCT_HOVER_ANIMATION = ENABLE_PRODUCT_HOVER_ANIMATION;

function cardImages(p) {
  if (p.images[0] && p.images[0].includes("-model")) {
    const alt = p.images.find((i) => !i.includes("-model")) || p.images[1] || p.images[0];
    return [p.images[0], alt];
  }
  const model = p.images.find((i) => /-model-(?!back)/.test(i));
  const front = p.images[0];
  return model ? [model, front] : [front, p.images[1]];
}

function colorOf(p) {
  return p.color || p.name.split("—").pop().trim();
}

function card(p) {
  const [main, alt] = cardImages(p);
  const flat = !p.images.some((i) => i.includes("-model"));
  const isModel = Boolean(main && main.includes("-model"));
  return `
    <a class="card rv" href="/product/${p.handle}" data-link>
      <div class="card-media${flat ? " flat" : ""}">
        <img src="${main}" class="${isModel ? "img-model" : ""}" alt="${esc(p.name)}" loading="lazy" />
        ${ENABLE_PRODUCT_HOVER_ANIMATION && alt ? `<img class="alt" src="${alt}" alt="" loading="lazy" />` : ""}
      </div>
      <div class="card-meta">
        <div>
          <div class="card-name">${esc(p.type)}</div>
          <div class="card-sub">${esc(colorOf(p))}</div>
        </div>
        <div>${inr(p.price)}</div>
      </div>
    </a>`;
}

/* ---------- Common UI Icons ---------- */
const plus = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
const tick = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
const arrow = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;
const go2 = `<svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M0 6h21M16 1l5 5-5 5"/></svg>`;

const EDIT = [
  { slug: "denim", line: "Six fits, straight to super baggy — Hulk, Rock, Jazz, Brawny and more." },
  { slug: "shirts", line: "Corduroy and denim shirts, some lined with fleece for winter." },
  { slug: "jackets", line: "Denim and corduroy truckers, a few with fur and fleece." },
  { slug: "cargos", line: "Comfort-fit cargos in 100% cotton, pockets down the leg." },
  { slug: "pants", line: "Light, heavy and comfort weights for every day." },
];

/* ---------- Home View (Home 2) ---------- */
function home2() {
  const ticker = ["Free shipping over ₹2,999", "Cut &amp; sewn in Delhi", "15-day easy returns", "Rope-dyed indigo", "Est. 2006"]
    .map((t) => `<span>${t}</span><i aria-hidden="true">/</i>`).join("");
  const P = (h) => byHandle.get(h);

  return `
    <section class="h2-hero" aria-label="Vintage Blue Winter 2026">
      <div class="h2-frame">
        <img src="/assets/ref/brick4k.jpg?v=2" alt="Model in a dark denim trucker and washed cargo jeans sitting on the hood of a black vintage car" />
        <p class="h2-word" aria-hidden="true">VINTAGE BLUE</p>
        <img class="h2-fg" src="/assets/ref/brick4k-layer.png?v=2" alt="" aria-hidden="true" />
      </div>
      <div class="h2-safe">
        <div class="h2-t h2-row"><span>The '70s trucker,<br />cut for now</span><span>Winter<br />2026</span><span>Vintage<br />Blue</span></div>
        <div class="h2-t" style="left: 3.2%; bottom: 6%">Rinse trucker <i>· ₹3,499</i><br />Washed cargo jean <i>· ₹2,499</i></div>
        <a class="h2-t h2-shop" href="/shop" data-link style="right: 3.2%; bottom: 6%"><span class="sq"></span>Shop<br />now<span class="bar"></span></a>
      </div>
    </section>

    <div class="h2-ticker" aria-hidden="true"><div class="h2-ticker-track">${ticker}${ticker}${ticker}</div></div>

    <section class="g-sec g-words-sec">
      <div class="g-words-top rv"><span>Shop by category</span><span>${products.length} pieces</span></div>
      <nav class="g-words" aria-label="Categories">
        ${EDIT.map((e) => {
          const n = products.filter((p) => p.categories.includes(e.slug)).length;
          const label = CATEGORIES.find((c) => c.slug === e.slug).label;
          return `<a class="rv" href="/shop/${e.slug}" data-link>${label}<sup>${n}</sup></a>`;
        }).join("")}
      </nav>
    </section>

    <section class="g-sec">
      <div class="g-head rv"><h2 class="g-title">Denim, by fit</h2><a href="/shop/denim" data-link>See more</a></div>
      <div class="g-box rv">
        ${[["hulk-32003-mid-blue", "Hulk Super Baggy", "hulk"], ["rock-163-dark-navy", "Rock Baggy", "rock"], ["jazz-3214-mid-blue", "Jazz Comfort", "jazz"], ["brawny-5462-navy", "Brawny Straight", "brawny"]].map(([h, label, pic]) => {
          const p = P(h);
          return `<a class="g-box-cell" href="/shop/denim?type=${encodeURIComponent(p.type)}" data-link>
            <div class="g-box-img"><img src="/assets/fits/${pic}.png?v=2" alt="Model in ${esc(label)} jeans" loading="lazy" /></div>
            <div class="g-box-cap"><span>${label}</span>${go2}</div>
          </a>`;
        }).join("")}
      </div>
    </section>

    <section class="hr-weekend h2-weekend">
      <video class="hr-weekend-bg" data-par-rel="0.14" src="/assets/video-weekend-hd.mp4" autoplay muted loop playsinline poster="/assets/video-weekend-poster.jpg" aria-hidden="true"></video>
      <div class="hr-weekend-panel"><ul class="hr-weekend-list hr-weekend-list-left">${["Truckers", "Overshirts", "Chore Coats", "Flannel", "Shearling"].map((t) => `<li>${t}</li>`).join("")}</ul></div>
      <div class="hr-weekend-panel"><ul class="hr-weekend-list hr-weekend-list-right">${["Straight Leg", "Wide Leg", "Selvedge", "Raw Denim"].map((t) => `<li>${t}</li>`).join("")}</ul></div>
      <div class="hr-weekend-title">
        <div class="rv">
          <p class="hr-weekend-eyebrow">Certified Off-Duty</p>
          <h2>Soft Launch Your Weekend</h2>
          <p class="hr-weekend-copy">Heavier washes, softer layers. The pieces that carry a Saturday from the porch to the road and back again.</p>
          <a href="/shop" class="hr-weekend-cta" data-link>Shop The Edit ${arrow}</a>
        </div>
      </div>
    </section>

    <section class="g-sec g-stag" aria-label="Jackets, shirts and pants">
      <a class="g-stag-col g-stag-1 rv" href="/shop/jackets" data-link>
        <p class="g-stag-note">Cropped and boxy,<br />cut a little short.<br /><span>Worn over blue jeans.</span></p>
        <div class="g-stag-img"><img src="/assets/editorial/editorial-jackets.jpg?v=2" alt="Model in a cropped brown corduroy shearling jacket and blue jeans" loading="lazy" /></div>
        <div class="g-stag-cap"><span>Jackets</span><em>Shop</em></div>
      </a>
      <a class="g-stag-col g-stag-2 rv" href="/shop/shirts" data-link>
        <div class="g-stag-img"><img src="/assets/editorial/editorial-shirts.jpg?v=1" alt="Model in a wine corduroy shirt and white linen pants" loading="lazy" /></div>
        <div class="g-stag-cap"><span>Shirts</span><em>Shop</em></div>
      </a>
      <a class="g-stag-col g-stag-3 rv" href="/shop/pants" data-link>
        <p class="g-stag-note">Pleated, relaxed,<br />made to move.<br /><span>Light and heavy weights.</span></p>
        <div class="g-stag-img"><img src="/assets/editorial/editorial-pants.jpg?v=3" alt="Model in a cream knit polo and grey pleated pants" loading="lazy" /></div>
        <div class="g-stag-cap"><span>Pants</span><em>Shop</em></div>
      </a>
    </section>

    <section class="g-sec tm-look" id="lookbook" aria-label="Lookbook">
      <div class="tm-l rv">
        <p class="tm-k">The lookbook</p>
        <p class="tm-p">Winter 2026, shot in one afternoon. Washed black denim, a sherpa collar and ecru jeans cut wide — the colours we keep coming back to.</p>
        <a class="tm-link" href="/lookbook" data-link>Explore the lookbook</a>
      </div>
      <div class="tm-main rv"><img src="/assets/editorial/lb-seated.jpg" alt="Model in a black sherpa-collar denim jacket and ecru wide jeans, seated" loading="lazy" /></div>
      <div class="tm-side">
        <div class="tm-detail rv"><img src="/assets/editorial/lb-collar.jpg" alt="Close-up of the sherpa collar" loading="lazy" /><p>The collar</p></div>
        <div class="tm-detail rv"><img src="/assets/editorial/lb-pants.jpg" alt="Close-up of the ecru wide-leg jeans" loading="lazy" /><p>The leg</p></div>
      </div>
      ${(() => {
        const pieces = [P("denim-jacket-152-coal-grey"), P("brawny-5464-off-white")].filter(Boolean);
        const total = pieces.reduce((n, p) => n + p.price, 0);
        return `<div class="tm-shop rv">
          <p class="tm-k">Shop the look</p>
          <ul>${pieces.map((p) => `<li><a href="/product/${p.handle}" data-link><img src="${p.images.find((x) => x.includes("-front")) || p.images[0]}" alt="" loading="lazy" /><span>${esc(p.name)}</span></a><b>${inr(p.price)}</b><button type="button" data-add="${p.handle}" aria-label="Add ${esc(p.name)} to bag">${plus}</button></li>`).join("")}</ul>
          <button type="button" class="tm-btn" data-add-all="${pieces.map((p) => p.handle).join(",")}">Add both · ${inr(total)}</button>
        </div>`;
      })()}
    </section>`;
}

function bindHome2() {
  const list = document.getElementById("h2Cats");
  if (!list) return;
  const imgs = document.querySelectorAll(".h2-cats-img img");
  list.querySelectorAll("li").forEach((li) => li.addEventListener("mouseenter", () => {
    list.querySelectorAll("li").forEach((x) => x.classList.toggle("on", x === li));
    imgs.forEach((im, k) => im.classList.toggle("on", k === +li.dataset.i));
  }));
}

/* ---------- About Page (About 7) ---------- */
const ED = (n) => {
  const [base, qs] = n.split("?");
  return `/assets/editorial/${base}.jpg${qs ? `?${qs}` : ""}`;
};
const abImg = (src, alt = "", cls = "", pos = "50% 40%") => `<div class="ab-img ${cls}"><img src="${src}" alt="${alt}" loading="lazy" style="object-position:${pos}" /></div>`;

function about7() {
  const ch = [
    ["Heritage", "It started<br />with denim.", "Founded in 2006 as a men's denim label. In 2022 we grew into a complete menswear brand — shirts, tees, trousers, cargos and jackets.", ED("raw-stairs"), "50% 30%"],
    ["Fabric", "Thirty-six years<br />of expertise behind us.", "Our sister company, Indigo Multifab, has sourced and traded fabric for over 36 years. It's why we can work with premium cloth and hold it to a high standard.", ED("denim-back"), "50% 55%"],
    ["Making", "Built on manufacturing<br />excellence.", "We also make for brands like The Souled Store, Monte Carlo and Octave as a private-label partner — the same care on every line we sew.", ED("brown-overshirt"), "50% 25%"],
    ["Responsibility", "A lasting impression,<br />not a lasting footprint.", "Organic and recycled materials, production offcuts recycled, and garments built to be worn and kept for years.", ED("cardigan-navy"), "50% 30%"],
    ["Today", "Across North<br />and East India.", "Punjab, J&amp;K, Himachal, Uttarakhand, Western UP, Rajasthan, Jharkhand and Bihar — and growing.", ED("lb-seated"), "50% 35%"],
  ];
  const nums = [["2006", "Founded"], ["2022", "Complete menswear"], ["36+", "Years of fabric expertise"], ["08", "States served"]];
  const values = [["Craftsmanship", "Fit, fabric and finish on every piece."], ["Authenticity", "Our own patterns, our own mill."], ["Quality", "Without compromise."], ["Responsibility", "Made to last, made with care."]];
  return `
    <section class="g-sec ab6-top">
      <h1 class="ab6-h rv">Where every thread<br />tells a story.</h1>
      <div class="ab6-cols rv"><p>Since 2006 — a men's denim label that grew into a complete menswear brand.</p><p>Backed by Indigo Multifab and 36 years of fabric expertise.</p><p>Fit, fabric and finish, without compromise. Made to be worn for years.</p></div>
    </section>

    <section class="g-sec ab3 ab7">
      <aside class="ab3-index"><p class="tm-k">Our story</p><ol id="abIndex">${ch.map(([t], i) => `<li><a href="#ch${i}" data-ch="${i}" onclick="event.preventDefault();document.getElementById('ch${i}').scrollIntoView({behavior:'smooth',block:'start'})"><span>${String(i + 1).padStart(2, "0")}</span>${t}</a></li>`).join("")}</ol><a class="tm-link" href="/shop" data-link>Shop the collection</a></aside>
      <div class="ab3-body">${ch.map(([t, h, c, src, pos], i) => `
        <article class="ab3-ch rv" id="ch${i}" data-ch="${i}">
          ${abImg(src, "", "ab3-img", pos)}
          <div class="ab3-txt"><p class="tm-k">${String(i + 1).padStart(2, "0")} — ${t}</p><h2 class="ab7-h">${h}</h2><p class="ab7-p">${c}</p></div>
        </article>`).join("")}
      </div>
    </section>

    <section class="g-sec"><div class="a2-nums">${nums.map(([n, l]) => `<div class="rv"><b>${n}</b><span>${l}</span></div>`).join("")}</div></section>

    <section class="g-sec ab7-phil">
      <p class="tm-k rv">Our philosophy</p>
      <p class="ab7-big rv">Great style is never excessive.</p>
      <div class="ab7-values">${values.map(([h, c]) => `<div class="rv"><h3>${h}</h3><p>${c}</p></div>`).join("")}</div>
    </section>

    <section class="a2-close">
      <img src="/assets/ref/garage2.jpg" alt="" aria-hidden="true" loading="lazy" style="object-position:50% 35%" />
      <p class="a2-c a2-c-tl">Our promise</p>
      <p class="a2-c a2-c-ml">Thoughtfully designed menswear,<br />made to be worn for years.</p>
      <a class="a2-c a2-c-br" href="/shop" data-link>Shop the collection →</a>
      <p class="a2-c a2-c-bl">Vintage Blue Jeanswear<br /><span>Est. 2006</span></p>
    </section>`;
}

function bindAbout7() {
  const idx = document.getElementById("abIndex");
  if (!idx) return;
  const links = idx.querySelectorAll("a");
  const obs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("on", a.dataset.ch === e.target.dataset.ch));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll(".ab3-ch[data-ch]").forEach((el) => obs.observe(el));
}

/* ---------- Lookbook Page (Lookbook 10) ---------- */
const LB2 = [
  { id: "01", name: "Sherpa & ecru", word: "Ecru", line: "Washed black denim, a sherpa collar, ecru cut wide.", img: "lb-seated", pos: "50% 35%", more: ["lb-collar", "lb-pants"], shop: ["denim-jacket-152-coal-grey", "brawny-5464-off-white"] },
  { id: "02", name: "Raw, head to toe", word: "Raw", line: "Unwashed indigo, top and bottom. Yours to break in.", img: "raw-stairs", pos: "50% 30%", more: ["denim-back"], shop: ["denim-fur-jacket-167-dark-blue", "brawny-5547-dark-indigo"] },
  { id: "03", name: "The cropped jacket", word: "Cropped", line: "Boxy and short, worn over blue jeans.", img: "suede-jacket", pos: "50% 30%", more: ["cardigan-navy"], shop: ["corduroy-jacket-171-black", "brawny-5464-off-white"] },
  { id: "04", name: "Light layers", word: "Linen", line: "A washed shirt, a knit on the shoulders, cream trousers.", img: "linen-stripe", pos: "50% 25%", more: ["polo-pants"], shop: ["denim-shirt-0042-washed-blue", "light-weight-pant-4037-cream"] },
  { id: "05", name: "Brown is the new navy", word: "Earth", line: "A heavy overshirt in brown, worn over cream.", img: "brown-overshirt", pos: "50% 25%", more: ["stripe-chair"], shop: ["corduroy-shirt-141-3-brown", "comfort-pant-4038-cream"] },
  { id: "06", name: "Washed blue", word: "Faded", line: "Double denim in a light wash, worn loose.", img: "denim-back", pos: "50% 45%", more: ["raw-stairs"], shop: ["denim-jacket-164-tinted-blue", "hulk-32004-ice-berg"] },
];
const lbPieces = (L) => L.shop.map((h) => byHandle.get(h)).filter(Boolean);
const lbTotal = (L) => inr(lbPieces(L).reduce((n, p) => n + p.price, 0));
const lbAdd = (L, cls = "") => `<button type="button" class="tm-btn ${cls}" data-add-all="${L.shop.join(",")}">Add the look · ${lbTotal(L)}</button>`;

function lookbook10() {
  const P = (h) => byHandle.get(h);
  const panel = (img, pos, kicker, head, label, to) => `
    <a class="lb10-panel rv" href="${to}" data-link>
      ${abImg(ED(img), "", "lb10-panel-img", pos)}
      <div class="lb10-panel-txt"><p class="lb10-kick">${kicker}</p><h3 class="lb10-head">${head}</h3><span class="lb10-pill">${label} ↗</span></div>
    </a>`;
  const spreadPic = (img, pos, h) => {
    const p = P(h);
    return `<figure class="lb10-sp-fig">${abImg(ED(img), "", "lb10-sp-img", pos)}${p ? `<figcaption><a href="/product/${p.handle}" data-link>${esc(p.name)}</a><span>${inr(p.price)}</span></figcaption>` : ""}</figure>`;
  };
  const jk = P("denim-jacket-152-coal-grey"), pt = P("brawny-5464-off-white");
  const mosaic = [null, null, ["lb-collar", jk, "Close-up of the sherpa collar on the washed black jacket", "50% 40%"], null, null, null, ["lb-pants", pt, "Close-up of the wide ecru trousers", "50% 55%"], null, null];

  return `
    <section class="lb10-cover" aria-label="Winter 2026 lookbook">
      <div class="lb10-cover-half">${abImg(ED("brown-overshirt"), "Model in a brown overshirt and cream trousers", "lb10-cover-img", "50% 20%")}</div>
      <div class="lb10-cover-half">${abImg(ED("lb-seated"), "Model in a washed black sherpa jacket and ecru jeans", "lb10-cover-img", "50% 30%")}</div>
      <p class="lb10-word" aria-hidden="true">Winter</p>
      <div class="lb10-card"><p class="lb10-card-k">Lookbook — Winter 2026</p><p>Six looks in denim, cord and cream.</p><a href="#lb10-looks" class="lb10-card-a">See the looks ↓</a></div>
    </section>

    <section class="lb10-duo">
      ${panel("raw-stairs", "50% 30%", "The raw jacket", "Raw, head to toe.", "Shop jackets", "/shop/jackets")}
      ${panel("linen-stripe", "50% 25%", "The washed shirt", "Light layers.", "Shop shirts", "/shop/shirts")}
    </section>

    <section class="g-sec lb10-time" id="lb10-looks">
      <aside class="lb10-time-side rv">
        <h2 class="lb10-time-h">Timeless</h2>
        <p class="lb10-time-p">Six looks for winter, built from the pieces we make — heavy denim, washed cord and cream trousers cut wide. Wear them as shown, or take a single piece and build your own around it.</p>
      </aside>
      <div class="lb10-time-pics">
        <figure class="rv">${abImg(ED("suede-jacket"), "Model in a cropped navy jacket and ecru jeans", "lb10-time-img", "50% 25%")}<figcaption>${esc(LB2[2].name)} — ${esc(LB2[2].line)}</figcaption></figure>
        <figure class="rv">${abImg(ED("cardigan-navy"), "Model in corduroy jacket olive and cream cargo", "lb10-time-img", "50% 30%")}<figcaption>Corduroy Jacket Olive , Cream Cargo</figcaption></figure>
      </div>
    </section>

    <section class="g-sec lb10-mosaic-sec">
      <div class="g-head rv"><h2 class="g-title">The grid — ${esc(LB2[0].name)}</h2><a href="/shop/jackets" data-link>Shop the look</a></div>
      <div class="lb10-mosaic">
        ${abImg(ED("lb-seated"), "Model in a washed black sherpa jacket and ecru jeans", "lb10-mosaic-bg", "50% 30%")}
        <div class="lb10-cells">${mosaic.map((c) => c
          ? `<a href="${c[1] ? `/product/${c[1].handle}` : "/shop"}" class="lb10-cell lb10-cell-p" data-link><span class="lb10-panel-in lb10-panel-photo"><img src="${ED(c[0])}" alt="${c[2]}" loading="lazy" style="object-position:${c[3]}" /></span>${c[1] ? `<span class="lb10-tag">${esc(c[1].name)} · ${inr(c[1].price)}</span>` : ""}</a>`
          : `<div class="lb10-cell" aria-hidden="true"></div>`).join("")}</div>
      </div>
      <div class="lb10-mosaic-foot"><p>${esc(LB2[0].line)}</p>${lbAdd(LB2[0])}</div>
    </section>

    <section class="lb10-spread-sec">
      <div class="lb10-spread-side rv"><p class="lb10-yr">W<span>/</span>26</p><p class="lb10-vert">Vintage Blue<br />Collection</p></div>
      <div class="lb10-spread rv">
        <div class="lb10-page lb10-page-l">
          <p class="lb10-pg-top"><span>Look 06</span><span>${esc(LB2[5].name)}</span></p>
          ${spreadPic("denim-back", "50% 40%", "denim-jacket-164-tinted-blue")}
          <p class="lb10-pg-n">18</p>
        </div>
        <div class="lb10-page lb10-page-r">
          <p class="lb10-pg-top"><span>Looks 04 — 05</span><span>From ${lbTotal(LB2[3])}</span></p>
          <div class="lb10-sp-grid">
            ${spreadPic("polo-pants?v=2", "50% 50%", "light-weight-pant-4037-cream")}
            ${spreadPic("stripe-chair", "50% 30%", "corduroy-shirt-141-3-brown")}
            ${spreadPic("lb-pants", "50% 60%", "brawny-5464-off-white")}
            ${spreadPic("lb-collar", "50% 40%", "denim-jacket-152-coal-grey")}
          </div>
          <p class="lb10-pg-n">19</p>
        </div>
      </div>
    </section>`;
}

/* ---------- Contact Views (Contact 11 & Contact 2) ---------- */
const CT_MAP = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent("Industrial Area A, Delhi, India")}`;
const ctTopics = ["Order enquiry", "Returns & exchanges", "Fit & sizing", "Wholesale / private label", "Collaborations & press"];

const ctFields = (opts = {}) => `
  <form class="ct-form cf ${opts.cls || ""}" id="ctForm" novalidate>
    <div class="ct2-two">
      <label><span>Name</span><input name="name" required autocomplete="name" placeholder="Your name" /></label>
      <label><span>Email</span><input name="email" type="email" required autocomplete="email" placeholder="you@email.com" /></label>
    </div>
    <label class="cf-select"><span>Subject</span>
      <select name="subject" id="ctSubject" required>
        <option value="" selected disabled>Choose a subject</option>
        ${ctTopics.map((t) => `<option>${esc(t)}</option>`).join("")}
        <option value="Other">Other</option>
      </select>
    </label>
    <label class="cf-other" id="ctOther" hidden><span>Your subject</span><input name="subject_other" placeholder="Tell us what it's about" /></label>
    <label><span>Message</span><textarea name="message" rows="${opts.rows || 5}" required placeholder="Write your message"></textarea></label>
    <button class="tm-btn full cf-send" type="submit">${opts.btn || "Send message"} <span aria-hidden="true">→</span></button>
    <p class="ct-done" id="ctDone" hidden>Thank you — your message is on its way. We'll reply within a day.</p>
  </form>`;

const ctMap = () => `
  <section class="g-sec cf-map rv">
    <div class="cf-map-frame">
      <iframe title="Map to the Vintage Blue studio" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent("Industrial Area A, Delhi, India")}&output=embed"></iframe>
      <div class="cf-map-card"><p class="tm-k">The studio</p><p class="cf-map-big">Industrial Area A, Delhi</p><p class="tm-p">Open 10am – 6pm IST</p><a class="tm-btn" href="${CT_MAP}" target="_blank" rel="noopener">Get directions ↗</a></div>
    </div>
  </section>`;

function contact11() {
  return `
    <section class="g-sec cx4">
      <div class="cx4-l rv">
        <p class="tm-k">Contact</p>
        <a class="cx4-big" href="mailto:hello@vintageblue.studio">hello@<br />vintageblue.studio</a>
        <p class="cx4-mid">Industrial Area A, Delhi</p>
        <p class="cx4-mid soft">10am – 6pm IST</p>
        <a class="tm-link" href="${CT_MAP}" target="_blank" rel="noopener">Get directions ↗</a>
      </div>
      <div class="cx4-r rv"><p class="tm-k">Or send a message</p>${ctFields({ cls: "fg7" })}</div>
    </section>
    ${ctMap()}`;
}

function contact2() {
  const faqs = [
    ["Is shipping free?", "Yes, on every order over ₹2,999."],
    ["Can I return something?", "Yes — easy returns within 15 days of delivery."],
    ["Which fit should I choose?", "Tell us your usual size and how you like your jeans to sit, and we'll suggest a fit."],
    ["Do you make for other brands?", "Yes. We're a manufacturing and private-label partner for retailers and fashion brands."],
  ];
  return `
    <section class="ct2">
      <div class="ct2-img">${abImg(ED("lb-seated"), "Model in a sherpa denim jacket and ecru jeans", "", "50% 35%")}<p class="ct2-cap">Vintage Blue Jeanswear<br /><span>Since 2006</span></p></div>
      <div class="ct2-r">
        <div><p class="tm-k">Contact</p><h1 class="ct2-h">Write to us.</h1><p class="tm-p">We usually reply within a day.</p></div>
        <form class="ct-form" id="ctForm" novalidate>
          <div class="ct2-two"><label><span>Name</span><input name="name" required autocomplete="name" /></label><label><span>Email</span><input name="email" type="email" required autocomplete="email" /></label></div>
          <label><span>Topic</span><select name="topic"><option>An order</option><option>Fit &amp; sizing</option><option>Wholesale / private label</option><option>Press</option><option>Something else</option></select></label>
          <label><span>Message</span><textarea name="message" rows="4" required></textarea></label>
          <button class="tm-btn full" type="submit">Send message</button>
          <p class="ct-done" id="ctDone" hidden>Thank you — we'll be in touch soon.</p>
        </form>
        <p class="ct2-mail">Or email <a href="mailto:hello@vintageblue.studio">hello@vintageblue.studio</a></p>
      </div>
      <div class="ct2-card rv"><p class="tm-k">The studio</p><p class="ct2-big">Industrial Area A, Delhi</p><p class="tm-p">Open 10am – 6pm IST.</p><a class="tm-link" href="${CT_MAP}" target="_blank" rel="noopener">Get directions ↗</a></div>
      <div class="ct2-card dark rv"><p class="tm-k">Brands &amp; retailers</p><p class="ct2-big">Manufacturing and private label.</p><p class="tm-p">Backed by 36 years of fabric sourcing through Indigo Multifab.</p><a class="tm-link" href="mailto:hello@vintageblue.studio?subject=Private%20label">Start a conversation ↗</a></div>
    </section>

    <section class="g-sec ct2-faq">
      <p class="tm-k rv">Questions</p>
      ${faqs.map(([q, a]) => `<details class="rv"><summary>${q}<i aria-hidden="true">+</i></summary><p>${a}</p></details>`).join("")}
    </section>`;
}

function bindContact() {
  const f = document.getElementById("ctForm");
  if (!f) return;
  const sel = document.getElementById("ctSubject"), other = document.getElementById("ctOther");
  if (sel && other) sel.addEventListener("change", () => {
    const on = sel.value === "Other";
    other.hidden = !on;
    other.querySelector("input").required = on;
    if (on) other.querySelector("input").focus();
  });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    f.querySelectorAll("label, button, .ct2-two, p:not(.ct-done), textarea").forEach((el) => (el.hidden = true));
    document.getElementById("ctDone").hidden = false;
  });
}

/* ---------- Shop Views ---------- */
const SORTS = [
  ["featured", "Featured"],
  ["price-asc", "Price: low to high"],
  ["price-desc", "Price: high to low"],
  ["name", "Alphabetical"],
];

function shopHero(cat, type) {
  if (cat !== "denim") return "";
  const fits = [
    ["Hulk", "hulk", "Super baggy"],
    ["Rock", "rock", "Baggy"],
    ["Jazz", "jazz", "Comfort"],
    ["Brawny", "brawny", "Straight"]
  ];
  return `<section class="sh-fits" aria-label="Denim fits">${fits.map(([t, pic, f]) => `
    <a class="sh-fit${type === t ? " on" : ""}" href="/shop/denim?type=${encodeURIComponent(t)}" data-link>
      <img src="/assets/fits/${pic}.png?v=2" alt="Model in ${t} jeans" />
      <span>${t}<i>${f}</i></span>
    </a>`).join("")}</section>`;
}

function shop(cat, sort = "featured", type = "") {
  let list = cat ? products.filter((p) => p.categories.includes(cat)) : [...products];
  if (type) list = list.filter((p) => p.type.toLowerCase() === type.toLowerCase());

  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

  const types = cat ? [...new Set(products.filter((p) => p.categories.includes(cat)).map((p) => p.type))] : [];
  const title = cat ? (CATEGORIES.find((c) => c.slug === cat)?.label ?? "Shop") : "All pieces";

  return `
    ${shopHero(cat, type)}
    <section class="page">
      <h1 class="page-title">${title}</h1>
      <div class="toolbar">
        <div class="tabs">
          <a href="/shop" class="${!cat ? "active" : ""}" data-link>All</a>
          ${CATEGORIES.map((c) => `<a href="/shop/${c.slug}" class="${cat === c.slug ? "active" : ""}" data-link>${c.label}</a>`).join("")}
        </div>
        <div class="toolbar-right">
          <span>${list.length} ${list.length === 1 ? "piece" : "pieces"}</span>
          <label>
            <span class="sr-only" style="position:absolute;left:-9999px">Sort products</span>
            <select id="sort">
              ${SORTS.map(([val, label]) => `<option value="${val}" ${sort === val ? "selected" : ""}>${label}</option>`).join("")}
            </select>
          </label>
        </div>
      </div>
      ${types.length > 1 ? `
      <div class="chips">
        <a href="/shop/${cat}" class="${!type ? "active" : ""}" data-link>All ${title}</a>
        ${types.map((t) => `<a href="/shop/${cat}?type=${encodeURIComponent(t)}" class="${type.toLowerCase() === t.toLowerCase() ? "active" : ""}" data-link>${t}</a>`).join("")}
      </div>` : ""}
      <div class="grid uy">${list.map(uyCard).join("")}</div>
    </section>`;
}

function uyCard(p) {
  const [main, alt] = cardImages(p);
  const isModel = Boolean(main && main.includes("-model"));
  return `
    <a class="uy-cell" href="/product/${p.handle}" data-link>
      <div class="uy-media">
        <img src="${main}" class="${isModel ? "img-model" : ""}" alt="${esc(p.name)}" loading="lazy" />
        ${ENABLE_PRODUCT_HOVER_ANIMATION && alt ? `<img class="alt" src="${alt}" alt="" loading="lazy" />` : ""}
      </div>
      <p class="uy-cap">${esc(p.type)} <span>${esc(colorOf(p))}</span> ${inr(p.price)}</p>
    </a>`;
}

/* ---------- Product Family & PDP Helpers ---------- */
function getFamilyKey(p) {
  const cat = p.categories[0];
  const type = p.type;
  if (cat === "cargos") return "comfort-cargo";
  if (cat === "pants") {
    if (type === "Light Weight Pant" || p.handle.startsWith("light-weight-pant")) return "light-weight-pant";
    if (type === "Heavy Pant" || p.handle.startsWith("heavy-pant")) return "heavy-pant";
    if (type === "Comfort Pant" || p.handle.startsWith("comfort-pant")) return "comfort-pant";
  }
  if (cat === "shirts") {
    if (type === "Corduroy Shirt With Fleece" || p.handle.startsWith("corduroy-shirt-with-fleece")) return "corduroy-shirt-fleece";
    if (type === "Corduroy Shirt" || p.handle.startsWith("corduroy-shirt")) return "corduroy-shirt";
    if (type === "Denim Shirt" || p.handle.startsWith("denim-shirt")) return "denim-shirt";
  }
  if (cat === "jackets") {
    if (type === "Corduroy Jacket" || p.handle.startsWith("corduroy-jacket")) return "corduroy-jacket";
    if (type === "Denim Fur Jacket" || p.handle.startsWith("denim-fur-jacket")) return "denim-fur-jacket";
    if (type === "Denim Fleece Jacket" || p.handle.startsWith("denim-fleece-jacket")) return "denim-fleece-jacket";
    if (type === "Denim Jacket" || p.handle.startsWith("denim-jacket")) return "denim-jacket";
  }
  if (cat === "denim") {
    if (type === "Hulk" || p.handle.startsWith("hulk")) return "hulk";
    if (type === "Jazz With Fleece" || p.handle.startsWith("jazz-with-fleece")) return "jazz-fleece";
    if (type === "Jazz" || p.handle.startsWith("jazz")) return "jazz";
    if (type === "Brawny" || p.handle.startsWith("brawny")) return "brawny";
    if (type === "Rock" || p.handle.startsWith("rock")) return "rock";
    if (type === "Joggers" || p.handle.startsWith("joggers")) return "joggers";
  }
  return type || cat;
}

const FAMILY_TITLES = {
  "comfort-cargo": "COMFORT CARGO",
  "light-weight-pant": "LIGHT WEIGHT PANT",
  "heavy-pant": "HEAVY PANT",
  "comfort-pant": "COMFORT PANT",
  "corduroy-shirt": "CORDUROY SHIRT",
  "denim-shirt": "DENIM SHIRT",
  "corduroy-shirt-fleece": "CORDUROY SHIRT WITH FLEECE",
  "corduroy-jacket": "CORDUROY JACKET",
  "denim-fur-jacket": "DENIM FUR JACKET",
  "denim-fleece-jacket": "DENIM FLEECE JACKET",
  "denim-jacket": "DENIM JACKET",
  "hulk": "HULK SUPER BAGGY JEAN",
  "jazz": "JAZZ COMFORT JEAN",
  "jazz-fleece": "JAZZ WITH FLEECE COMFORT JEAN",
  "brawny": "BRAWNY STRAIGHT JEAN",
  "rock": "ROCK BAGGY JEAN",
  "joggers": "DENIM JOGGER"
};

function getFitLabel(p) {
  let fit = (p.fit || "").replace(/cargos/i, "").trim();
  if (!fit.toLowerCase().includes("fit")) fit += " FIT";
  return fit.toUpperCase();
}

function getSizeRange(p) {
  if (!p.sizes || !p.sizes.length) return "";
  const first = p.sizes[0];
  const last = p.sizes[p.sizes.length - 1];
  return `SIZES ${first}–${last}`;
}

function renderDetailRows(p) {
  const rows = [
    ["Style no.", p.styleNo],
    ["Fit", p.fit],
    ["Fabric", p.material],
    ["Colour", colorOf(p)],
  ].filter(([, v]) => v);

  return `
    ${rows.map(([k, v]) => `<li><span>${k}</span><span>${esc(v)}</span></li>`).join("")}
    <li><span>Shipping</span><span>Free over ₹1,999 · 15-day returns</span></li>
  `;
}

const IMG_DIMS = {"comfort-cargo-9018-mouse-model-front.jpg":[758,1024],"comfort-cargo-9018-mouse-front.jpg":[687,1024],"comfort-cargo-9018-mouse-back.jpg":[687,1024],"comfort-cargo-9018-mouse-model-back.jpg":[758,1024],"comfort-cargo-9018-black-model-front.jpg":[758,1024],"comfort-cargo-9018-black-front.jpg":[687,1024],"comfort-cargo-9018-black-back.jpg":[687,1024],"comfort-cargo-9018-dark-grey-model-front.jpg":[758,1024],"comfort-cargo-9018-dark-grey-front.jpg":[687,1024],"comfort-cargo-9018-dark-grey-back.jpg":[687,1024],"comfort-cargo-9018-dark-grey-model-back.jpg":[765,1024],"comfort-cargo-9019-stone-model-front.jpg":[758,1024],"comfort-cargo-9019-stone-front.jpg":[758,1024],"comfort-cargo-9019-stone-back.jpg":[687,1024],"comfort-cargo-9018-light-olive-model-front.jpg":[758,1024],"comfort-cargo-9018-light-olive-front.jpg":[687,1024],"comfort-cargo-9018-light-olive-back.jpg":[687,1024],"comfort-cargo-9018-light-olive-model-back.jpg":[765,1024],"comfort-cargo-9018-cream-model-front.jpg":[758,1024],"comfort-cargo-9018-cream-front.jpg":[687,1024],"comfort-cargo-9018-cream-back.jpg":[687,1024],"comfort-cargo-9019-black-model-front.jpg":[765,1024],"comfort-cargo-9019-black-front.jpg":[687,1024],"comfort-cargo-9019-black-model-back.jpg":[758,1024],"comfort-cargo-9019-black-back.jpg":[687,1024],"comfort-cargo-9019-grey-model-front.jpg":[758,1024],"comfort-cargo-9019-grey-front.jpg":[687,1024],"comfort-cargo-9019-grey-back.jpg":[687,1024],"comfort-cargo-9019-coffee-model-front.jpg":[758,1024],"comfort-cargo-9019-coffee-front.jpg":[687,1024],"comfort-cargo-9019-coffee-model-back.jpg":[682,1024],"comfort-cargo-9019-coffee-back.jpg":[687,1024],"comfort-cargo-9019-cream-model-front.jpg":[758,1024],"comfort-cargo-9019-cream-front.jpg":[758,1024],"comfort-cargo-9019-cream-back.jpg":[687,1024],"comfort-cargo-9019-navy-model-front.jpg":[758,1024],"comfort-cargo-9019-navy-front.jpg":[687,1024],"comfort-cargo-9019-navy-back.jpg":[687,1024],"comfort-cargo-9018-olive-model-front.jpg":[758,1024],"comfort-cargo-9018-olive-front.jpg":[758,1024],"comfort-cargo-9018-olive-back.jpg":[687,1024],"comfort-cargo-9019-khaki-model-front.jpg":[758,1024],"comfort-cargo-9019-khaki-front.jpg":[687,1024],"comfort-cargo-9019-khaki-back.jpg":[687,1024],"comfort-cargo-9019-olive-model-front.jpg":[758,1024],"comfort-cargo-9019-olive-front.jpg":[687,1024],"comfort-cargo-9019-olive-back.jpg":[687,1024],"light-weight-pant-4037-light-grey-model-front.jpg":[758,1024],"light-weight-pant-4037-light-grey-front.jpg":[687,1024],"light-weight-pant-4037-light-grey-model-back.jpg":[758,1024],"light-weight-pant-4037-light-grey-back.jpg":[687,1024],"light-weight-pant-4035-khaki-model-front.jpg":[758,1024],"light-weight-pant-4035-khaki-front.jpg":[687,1024],"light-weight-pant-4035-khaki-model-back.jpg":[758,1024],"light-weight-pant-4035-khaki-back.jpg":[687,1024],"light-weight-pant-4037-cream-model-front.jpg":[758,1024],"light-weight-pant-4037-cream-front.jpg":[687,1024],"light-weight-pant-4037-cream-model-back.jpg":[758,1024],"light-weight-pant-4037-cream-back.jpg":[687,1024],"light-weight-pant-4035-navy-model-front.jpg":[758,1024],"light-weight-pant-4035-navy-front.jpg":[758,1024],"light-weight-pant-4035-navy-back.jpg":[687,1024],"light-weight-pant-4035-pista-model-front.jpg":[758,1024],"light-weight-pant-4035-pista-front.jpg":[687,1024],"light-weight-pant-4035-pista-model-back.jpg":[758,1024],"light-weight-pant-4035-pista-back.jpg":[687,1024],"heavy-pant-4036-black-model-front.png":[758,1024],"heavy-pant-4036-black-front.jpg":[687,1024],"heavy-pant-4036-black-back.jpg":[687,1024],"heavy-pant-4036-olive-model-front.jpg":[758,1024],"heavy-pant-4036-olive-front.jpg":[758,1024],"heavy-pant-4036-olive-back.jpg":[687,1024],"comfort-pant-4038-cream-model-front.jpg":[765,1024],"comfort-pant-4038-cream-front.jpg":[687,1024],"comfort-pant-4038-cream-back.jpg":[687,1024],"comfort-pant-4038-black-model-front.jpg":[758,1024],"comfort-pant-4038-black-front.jpg":[687,1024],"comfort-pant-4038-black-back.jpg":[687,1024],"comfort-pant-4038-beige-model-front.jpg":[758,1024],"comfort-pant-4038-beige-front.jpg":[687,1024],"comfort-pant-4038-beige-model-back.jpg":[758,1024],"comfort-pant-4038-beige-back.jpg":[687,1024],"comfort-pant-4038-khaki-model-front.png":[758,1024],"comfort-pant-4038-khaki-front.png":[1024,765],"comfort-pant-4038-khaki-back.png":[767,1024],"corduroy-shirt-0041-beige-model-front.jpg":[758,1024],"corduroy-shirt-0041-beige-front.jpg":[758,1024],"corduroy-shirt-0041-beige-back.jpg":[758,1024],"corduroy-shirt-0041-beige-model-back.jpg":[758,1024],"corduroy-shirt-141-1-navy-model-front.jpg":[758,1024],"corduroy-shirt-141-1-navy-front.jpg":[758,1024],"corduroy-shirt-141-1-navy-back.jpg":[758,1024],"corduroy-shirt-0039-olive-model-front.jpg":[758,1024],"corduroy-shirt-0039-olive-front.jpg":[758,1024],"corduroy-shirt-0039-olive-model-back.jpg":[758,1024],"corduroy-shirt-0039-olive-back.jpg":[758,1024],"denim-shirt-0038-black-model-front.jpg":[758,1024],"denim-shirt-0038-black-front.jpg":[758,1024],"denim-shirt-0038-black-model-back.jpg":[758,1024],"denim-shirt-0038-black-back.jpg":[758,1024],"denim-shirt-0043-ice-berg-model-front.jpg":[758,1024],"denim-shirt-0043-ice-berg-front.jpg":[758,1024],"denim-shirt-0043-ice-berg-model-back.jpg":[758,1024],"denim-shirt-0043-ice-berg-back.jpg":[758,1024],"denim-shirt-0044-black-model-front.jpg":[758,1024],"denim-shirt-0044-black-front.jpg":[758,1024],"denim-shirt-0044-black-model-back.jpg":[758,1024],"denim-shirt-0044-black-back.jpg":[758,1024],"denim-shirt-0027-blue-ocean-model-front.jpg":[758,1024],"denim-shirt-0027-blue-ocean-front.jpg":[758,1024],"denim-shirt-0027-blue-ocean-model-back.jpg":[758,1024],"denim-shirt-0027-blue-ocean-back.jpg":[758,1024],"corduroy-shirt-141-fawn-model-front.jpg":[758,1024],"corduroy-shirt-141-fawn-front.jpg":[758,1024],"corduroy-shirt-141-fawn-back.jpg":[758,1024],"denim-shirt-0023-icy-blue-model-front.jpg":[758,1024],"denim-shirt-0023-icy-blue-front.jpg":[758,1024],"denim-shirt-0023-icy-blue-model-back.jpg":[758,1024],"denim-shirt-0023-icy-blue-back.jpg":[758,1024],"denim-shirt-0042-washed-blue-model-front.jpg":[758,1024],"denim-shirt-0042-washed-blue-front.jpg":[758,1024],"denim-shirt-0042-washed-blue-model-back.jpg":[758,1024],"denim-shirt-0042-washed-blue-back.jpg":[758,1024],"corduroy-shirt-with-fleece-142-2-black-model-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-2-black-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-2-black-model-back.jpg":[758,1024],"corduroy-shirt-with-fleece-142-2-black-back.jpg":[758,1024],"corduroy-shirt-with-fleece-142-1-beige-model-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-1-beige-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-1-beige-model-back.jpg":[758,1024],"corduroy-shirt-with-fleece-142-1-beige-back.jpg":[758,1024],"corduroy-shirt-141-2-wine-model-front.jpg":[758,1024],"corduroy-shirt-141-2-wine-front.jpg":[758,1024],"corduroy-shirt-141-2-wine-back.jpg":[758,1024],"corduroy-shirt-with-fleece-142-4-navy-model-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-4-navy-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-4-navy-back.jpg":[758,1024],"corduroy-shirt-with-fleece-142-6-wine-model-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-6-wine-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-6-wine-back.jpg":[758,1024],"corduroy-shirt-with-fleece-142-5-olive-model-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-5-olive-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-5-olive-back.jpg":[758,1024],"denim-shirt-0024-dark-blue-model-front.jpg":[758,1024],"denim-shirt-0024-dark-blue-front.jpg":[758,1024],"denim-shirt-0024-dark-blue-model-back.jpg":[758,1024],"denim-shirt-0024-dark-blue-back.jpg":[758,1024],"corduroy-shirt-0040-fawn-model-front.jpg":[758,1024],"corduroy-shirt-0040-fawn-front.jpg":[758,1024],"corduroy-shirt-0040-fawn-model-back.jpg":[758,1024],"corduroy-shirt-0040-fawn-back.jpg":[758,1024],"corduroy-shirt-141-black-model-front.jpg":[758,1024],"corduroy-shirt-141-black-front.jpg":[758,1024],"corduroy-shirt-141-black-back.jpg":[758,1024],"corduroy-shirt-141-3-brown-model-front.jpg":[758,1024],"corduroy-shirt-141-3-brown-front.jpg":[758,1024],"corduroy-shirt-141-3-brown-back.jpg":[758,1024],"corduroy-shirt-with-fleece-142-3-brown-model-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-3-brown-front.jpg":[758,1024],"corduroy-shirt-with-fleece-142-3-brown-back.jpg":[758,1024],"corduroy-shirt-141-4-olive-model-front.jpg":[758,1024],"corduroy-shirt-141-4-olive-front.jpg":[758,1024],"corduroy-shirt-141-4-olive-back.jpg":[758,1024],"corduroy-jacket-173-brown-model-front.jpg":[758,1024],"corduroy-jacket-173-brown-front.jpg":[682,1024],"corduroy-jacket-173-brown-model-back.jpg":[682,1024],"corduroy-jacket-173-brown-back.jpg":[682,1024],"corduroy-jacket-171-black-model-front.jpg":[758,1024],"corduroy-jacket-171-black-front.jpg":[682,1024],"corduroy-jacket-171-black-model-back.jpg":[682,1024],"corduroy-jacket-171-black-back.jpg":[682,1024],"corduroy-jacket-172-olive-model-front.jpg":[758,1024],"corduroy-jacket-172-olive-front.jpg":[682,1024],"corduroy-jacket-172-olive-back.jpg":[682,1024],"denim-fur-jacket-167-dark-blue-model-front.jpg":[768,1024],"denim-fur-jacket-167-dark-blue-front.jpg":[682,1024],"denim-fur-jacket-167-dark-blue-model-back.jpg":[682,1024],"denim-fur-jacket-167-dark-blue-back.jpg":[682,1024],"denim-fur-jacket-163-blue-skin-model-front.jpg":[758,1024],"denim-fur-jacket-163-blue-skin-front.jpg":[758,1024],"denim-fur-jacket-163-blue-skin-back.jpg":[682,1024],"denim-fleece-jacket-169-moon-light-model-front.jpg":[758,1024],"denim-fleece-jacket-169-moon-light-front.jpg":[682,1024],"denim-fleece-jacket-169-moon-light-back.jpg":[679,1024],"denim-jacket-152-coal-grey-model-front.jpg":[765,1024],"denim-jacket-152-coal-grey-front.jpg":[682,1024],"denim-jacket-152-coal-grey-back.jpg":[679,1024],"denim-jacket-164-tinted-blue-model-front.jpg":[682,1024],"denim-jacket-164-tinted-blue-front.jpg":[682,1024],"denim-jacket-164-tinted-blue-model-back.jpg":[682,1024],"denim-jacket-164-tinted-blue-back.jpg":[682,1024],"hulk-32002-dark-blue-front-Bt0NhxO4.jpg":[1088,1445],"hulk-32002-dark-blue-model-front.jpg":[758,1024],"hulk-32002-dark-blue-model-back.jpg":[758,1024],"jazz-3178-ice-berg-front-lYX2jf5X.jpg":[1088,1445],"jazz-3178-ice-berg-model-front.jpg":[758,1024],"jazz-3178-ice-berg-model-back.jpg":[758,1024],"jazz-with-fleece-035-light-blue-front-Dkn48N6j.jpg":[1088,1445],"jazz-with-fleece-035-light-blue-model-front.jpg":[758,1024],"jazz-with-fleece-035-light-blue-model-back.jpg":[758,1024],"jazz-3180-dark-blue-front-BaJIlRno.jpg":[1088,1445],"jazz-3180-dark-blue-model-front.jpg":[758,1024],"jazz-3180-dark-blue-model-back.jpg":[758,1024],"jazz-3200-tinted-indigo-front-C3F__Z1p.jpg":[1088,1445],"jazz-3200-tinted-indigo-model-front.jpg":[758,1024],"jazz-3200-tinted-indigo-model-back.jpg":[758,1024],"brawny-5551-tinted-indigo-front-2zlxb7WC.jpg":[1088,1445],"brawny-5551-tinted-indigo-model-front.jpg":[758,1024],"brawny-5551-tinted-indigo-model-back.jpg":[758,1024],"jazz-3124-raw-wash-front-DdMGN_zL.jpg":[1088,1445],"jazz-3124-raw-wash-model-front.jpg":[758,1024],"jazz-3124-raw-wash-model-back.jpg":[758,1024],"jazz-with-fleece-18014-marvin-blue-front-CftPQ5_l.jpg":[1088,1445],"jazz-with-fleece-18014-marvin-blue-model-front.jpg":[758,1024],"jazz-with-fleece-18014-marvin-blue-model-back.jpg":[758,1024],"hulk-32003-mid-blue-front-CAKg8T9G.jpg":[1088,1445],"hulk-32003-mid-blue-model-front.jpg":[758,1024],"hulk-32003-mid-blue-model-back.jpg":[758,1024],"brawny-5463-grey-front-CP0iDydS.jpg":[1088,1445],"brawny-5463-grey-model-front.jpg":[758,1024],"brawny-5463-grey-model-back.jpg":[758,1024],"jazz-with-fleece-031-blue-ridge-front-CoXrGj-4.jpg":[1088,1445],"jazz-with-fleece-031-blue-ridge-model-front.jpg":[758,1024],"jazz-with-fleece-031-blue-ridge-model-back.jpg":[758,1024],"rock-159-dark-indigo-front-29cM2r88.jpg":[1088,1445],"rock-159-dark-indigo-model-front.jpg":[758,1024],"rock-159-dark-indigo-model-back.jpg":[758,1024],"brawny-5549-dark-navy-front-biCNLUV2.jpg":[1088,1445],"brawny-5549-dark-navy-model-front.jpg":[758,1024],"brawny-5549-dark-navy-model-back.jpg":[758,1024],"jazz-3190-black-front-kM-jb579.jpg":[1088,1445],"jazz-3190-black-model-front.jpg":[758,1024],"jazz-3190-black-model-back.jpg":[758,1024],"brawny-5547-dark-indigo-front-DzVynxx4.jpg":[1088,1445],"brawny-5547-dark-indigo-model-front.jpg":[758,1024],"brawny-5547-dark-indigo-model-back.jpg":[758,1024],"rock-166-raw-wash-front-BRbm6bB3.jpg":[1088,1445],"rock-166-raw-wash-model-front.jpg":[758,1024],"rock-166-raw-wash-model-back.jpg":[758,1024],"jazz-3214-mid-blue-front-bJwElJGD.jpg":[1088,1445],"jazz-3214-mid-blue-model-front.jpg":[758,1024],"jazz-3214-mid-blue-model-back.jpg":[758,1024],"jazz-3214-mid-blue-back-iZx6FK9d.jpg":[1088,1445],"brawny-5462-navy-model-front.jpg":[758,1024],"brawny-5462-navy-front-C06oYZ3y.jpg":[1088,1445],"brawny-5462-navy-model-back.jpg":[758,1024],"joggers-2001-black-front-BLGAVp8G.jpg":[1087,1446],"joggers-2001-black-model-front.jpg":[758,1024],"joggers-2001-black-model-back.jpg":[758,1024],"jazz-with-fleece-028-grease-black-front-DOkzeAmC.jpg":[1088,1445],"jazz-with-fleece-028-grease-black-model-front.jpg":[758,1024],"jazz-with-fleece-028-grease-black-model-back.jpg":[758,1024],"rock-163-dark-navy-front-DsjI4Vv3.jpg":[1088,1445],"rock-163-dark-navy-model-front.jpg":[758,1024],"rock-163-dark-navy-model-back.jpg":[758,1024],"joggers-2002-indigo-front-D73MwCnL.jpg":[1088,1445],"joggers-2002-indigo-model-front.jpg":[758,1024],"joggers-2002-indigo-model-back.jpg":[758,1024],"jazz-with-fleece-033-mid-blue-front-CnuwJajr.jpg":[1088,1445],"jazz-with-fleece-033-mid-blue-model-front.jpg":[758,1024],"jazz-with-fleece-033-mid-blue-model-back.jpg":[758,1024],"joggers-2003-tinted-indigo-front-TP3CQqeO.jpg":[1088,1445],"joggers-2003-tinted-indigo-model-front.jpg":[758,1024],"joggers-2003-tinted-indigo-model-back.jpg":[758,1024],"hulk-32004-ice-berg-front-qrKdcgax.jpg":[1088,1445],"hulk-32004-ice-berg-model-front.jpg":[758,1024],"hulk-32004-ice-berg-model-back.jpg":[758,1024],"brawny-5484-black-front-iEUBJP8Y.jpg":[1088,1445],"brawny-5484-black-model-front.jpg":[758,1024],"brawny-5484-black-model-back.jpg":[758,1024],"brawny-5464-off-white-front-CLgSl1gR.jpg":[1088,1445],"brawny-5464-off-white-model-front.jpg":[758,1024],"brawny-5464-off-white-model-back.jpg":[758,1024],"hulk-32001-coal-front-TbEBk64t.jpg":[1088,1445],"hulk-32001-coal-model-front.jpg":[758,1024],"hulk-32001-coal-model-back.jpg":[758,1024],"brawny-5461-black-front-BE35mDq-.jpg":[1089,1445],"brawny-5461-black-model-front.jpg":[758,1024],"brawny-5461-black-model-back.jpg":[758,1024]};

const IMG_BG = {"comfort-cargo-9018-mouse-model-front.jpg":"rgb(251, 251, 251)","comfort-cargo-9018-mouse-front.jpg":"rgb(242, 242, 242)","comfort-cargo-9018-mouse-back.jpg":"rgb(243, 242, 244)","comfort-cargo-9018-mouse-model-back.jpg":"rgb(240, 242, 242)","comfort-cargo-9018-black-model-front.jpg":"rgb(244, 244, 244)","comfort-cargo-9018-black-front.jpg":"rgb(249, 250, 249)","comfort-cargo-9018-black-back.jpg":"rgb(255, 255, 255)","comfort-cargo-9018-dark-grey-model-front.jpg":"rgb(239, 240, 237)","comfort-cargo-9018-dark-grey-front.jpg":"rgb(250, 250, 250)","comfort-cargo-9018-dark-grey-back.jpg":"rgb(250, 250, 250)","comfort-cargo-9018-dark-grey-model-back.jpg":"rgb(240, 240, 238)","comfort-cargo-9019-stone-model-front.jpg":"rgb(251, 252, 252)","comfort-cargo-9019-stone-front.jpg":"rgb(245, 245, 245)","comfort-cargo-9019-stone-back.jpg":"rgb(247, 247, 247)","comfort-cargo-9018-light-olive-model-front.jpg":"rgb(245, 245, 245)","comfort-cargo-9018-light-olive-front.jpg":"rgb(248, 248, 248)","comfort-cargo-9018-light-olive-back.jpg":"rgb(248, 248, 248)","comfort-cargo-9018-light-olive-model-back.jpg":"rgb(245, 245, 244)","comfort-cargo-9018-cream-model-front.jpg":"rgb(255, 255, 255)","comfort-cargo-9018-cream-front.jpg":"rgb(244, 244, 244)","comfort-cargo-9018-cream-back.jpg":"rgb(245, 245, 245)","comfort-cargo-9019-black-model-front.jpg":"rgb(246, 246, 245)","comfort-cargo-9019-black-front.jpg":"rgb(248, 248, 247)","comfort-cargo-9019-black-model-back.jpg":"rgb(247, 247, 247)","comfort-cargo-9019-black-back.jpg":"rgb(248, 248, 248)","comfort-cargo-9019-grey-model-front.jpg":"rgb(250, 250, 250)","comfort-cargo-9019-grey-front.jpg":"rgb(251, 251, 251)","comfort-cargo-9019-grey-back.jpg":"rgb(251, 251, 251)","comfort-cargo-9019-coffee-model-front.jpg":"rgb(253, 253, 253)","comfort-cargo-9019-coffee-front.jpg":"rgb(255, 255, 255)","comfort-cargo-9019-coffee-model-back.jpg":"rgb(118, 105, 92)","comfort-cargo-9019-coffee-back.jpg":"rgb(255, 255, 255)","comfort-cargo-9019-cream-model-front.jpg":"rgb(254, 254, 255)","comfort-cargo-9019-cream-front.jpg":"rgb(219, 215, 211)","comfort-cargo-9019-cream-back.jpg":"rgb(245, 246, 245)","comfort-cargo-9019-navy-model-front.jpg":"rgb(247, 247, 246)","comfort-cargo-9019-navy-front.jpg":"rgb(248, 248, 248)","comfort-cargo-9019-navy-back.jpg":"rgb(248, 248, 248)","comfort-cargo-9018-olive-model-front.jpg":"rgb(249, 249, 249)","comfort-cargo-9018-olive-front.jpg":"rgb(212, 212, 210)","comfort-cargo-9018-olive-back.jpg":"rgb(250, 250, 250)","comfort-cargo-9019-khaki-model-front.jpg":"rgb(246, 247, 245)","comfort-cargo-9019-khaki-front.jpg":"rgb(248, 248, 248)","comfort-cargo-9019-khaki-back.jpg":"rgb(247, 247, 247)","comfort-cargo-9019-olive-model-front.jpg":"rgb(240, 241, 238)","comfort-cargo-9019-olive-front.jpg":"rgb(247, 247, 247)","comfort-cargo-9019-olive-back.jpg":"rgb(249, 249, 249)","light-weight-pant-4037-light-grey-model-front.jpg":"rgb(222, 222, 222)","light-weight-pant-4037-light-grey-front.jpg":"rgb(244, 244, 244)","light-weight-pant-4037-light-grey-model-back.jpg":"rgb(218, 219, 219)","light-weight-pant-4037-light-grey-back.jpg":"rgb(250, 250, 250)","light-weight-pant-4035-khaki-model-front.jpg":"rgb(216, 217, 217)","light-weight-pant-4035-khaki-front.jpg":"rgb(251, 251, 251)","light-weight-pant-4035-khaki-model-back.jpg":"rgb(217, 217, 218)","light-weight-pant-4035-khaki-back.jpg":"rgb(244, 244, 244)","light-weight-pant-4037-cream-model-front.jpg":"rgb(232, 232, 235)","light-weight-pant-4037-cream-front.jpg":"rgb(244, 244, 244)","light-weight-pant-4037-cream-model-back.jpg":"rgb(224, 224, 226)","light-weight-pant-4037-cream-back.jpg":"rgb(235, 236, 238)","light-weight-pant-4035-navy-model-front.jpg":"rgb(243, 243, 243)","light-weight-pant-4035-navy-front.jpg":"rgb(224, 224, 224)","light-weight-pant-4035-navy-back.jpg":"rgb(249, 249, 249)","light-weight-pant-4035-pista-model-front.jpg":"rgb(215, 215, 217)","light-weight-pant-4035-pista-front.jpg":"rgb(246, 247, 247)","light-weight-pant-4035-pista-model-back.jpg":"rgb(221, 220, 223)","light-weight-pant-4035-pista-back.jpg":"rgb(247, 247, 247)","heavy-pant-4036-black-model-front.png":"rgb(254, 254, 254)","heavy-pant-4036-black-front.jpg":"rgb(229, 229, 229)","heavy-pant-4036-black-back.jpg":"rgb(228, 228, 227)","heavy-pant-4036-olive-model-front.jpg":"rgb(254, 254, 254)","heavy-pant-4036-olive-front.jpg":"rgb(232, 232, 230)","heavy-pant-4036-olive-back.jpg":"rgb(230, 230, 229)","comfort-pant-4038-cream-model-front.jpg":"rgb(254, 254, 254)","comfort-pant-4038-cream-front.jpg":"rgb(239, 238, 237)","comfort-pant-4038-cream-back.jpg":"rgb(242, 242, 241)","comfort-pant-4038-black-model-front.jpg":"rgb(254, 254, 254)","comfort-pant-4038-black-front.jpg":"rgb(239, 239, 239)","comfort-pant-4038-black-back.jpg":"rgb(230, 230, 229)","comfort-pant-4038-beige-model-front.jpg":"rgb(221, 221, 222)","comfort-pant-4038-beige-front.jpg":"rgb(242, 241, 240)","comfort-pant-4038-beige-model-back.jpg":"rgb(216, 217, 219)","comfort-pant-4038-beige-back.jpg":"rgb(241, 240, 239)","comfort-pant-4038-khaki-model-front.png":"rgb(241, 241, 241)","comfort-pant-4038-khaki-front.png":"rgb(250, 250, 250)","comfort-pant-4038-khaki-back.png":"rgb(232, 233, 231)","corduroy-shirt-0041-beige-model-front.jpg":"rgb(248, 250, 251)","corduroy-shirt-0041-beige-front.jpg":"rgb(255, 255, 255)","corduroy-shirt-0041-beige-back.jpg":"rgb(239, 243, 248)","corduroy-shirt-0041-beige-model-back.jpg":"rgb(248, 251, 251)","corduroy-shirt-141-1-navy-model-front.jpg":"rgb(242, 242, 241)","corduroy-shirt-141-1-navy-front.jpg":"rgb(255, 255, 255)","corduroy-shirt-141-1-navy-back.jpg":"rgb(252, 252, 252)","corduroy-shirt-0039-olive-model-front.jpg":"rgb(240, 241, 240)","corduroy-shirt-0039-olive-front.jpg":"rgb(246, 246, 248)","corduroy-shirt-0039-olive-model-back.jpg":"rgb(239, 239, 239)","corduroy-shirt-0039-olive-back.jpg":"rgb(240, 244, 246)","denim-shirt-0038-black-model-front.jpg":"rgb(242, 242, 242)","denim-shirt-0038-black-front.jpg":"rgb(247, 248, 243)","denim-shirt-0038-black-model-back.jpg":"rgb(242, 242, 241)","denim-shirt-0038-black-back.jpg":"rgb(244, 247, 249)","denim-shirt-0043-ice-berg-model-front.jpg":"rgb(236, 236, 235)","denim-shirt-0043-ice-berg-front.jpg":"rgb(234, 233, 228)","denim-shirt-0043-ice-berg-model-back.jpg":"rgb(235, 235, 235)","denim-shirt-0043-ice-berg-back.jpg":"rgb(239, 240, 235)","denim-shirt-0044-black-model-front.jpg":"rgb(243, 243, 242)","denim-shirt-0044-black-front.jpg":"rgb(246, 246, 247)","denim-shirt-0044-black-model-back.jpg":"rgb(242, 242, 241)","denim-shirt-0044-black-back.jpg":"rgb(245, 245, 247)","denim-shirt-0027-blue-ocean-model-front.jpg":"rgb(236, 236, 236)","denim-shirt-0027-blue-ocean-front.jpg":"rgb(234, 234, 229)","denim-shirt-0027-blue-ocean-model-back.jpg":"rgb(236, 236, 236)","denim-shirt-0027-blue-ocean-back.jpg":"rgb(232, 232, 228)","corduroy-shirt-141-fawn-model-front.jpg":"rgb(252, 252, 252)","corduroy-shirt-141-fawn-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-141-fawn-back.jpg":"rgb(243, 243, 243)","denim-shirt-0023-icy-blue-model-front.jpg":"rgb(237, 237, 237)","denim-shirt-0023-icy-blue-front.jpg":"rgb(234, 233, 228)","denim-shirt-0023-icy-blue-model-back.jpg":"rgb(237, 237, 236)","denim-shirt-0023-icy-blue-back.jpg":"rgb(247, 247, 248)","denim-shirt-0042-washed-blue-model-front.jpg":"rgb(236, 236, 235)","denim-shirt-0042-washed-blue-front.jpg":"rgb(234, 233, 228)","denim-shirt-0042-washed-blue-model-back.jpg":"rgb(236, 236, 235)","denim-shirt-0042-washed-blue-back.jpg":"rgb(238, 238, 240)","corduroy-shirt-with-fleece-142-2-black-model-front.jpg":"rgb(240, 240, 240)","corduroy-shirt-with-fleece-142-2-black-front.jpg":"rgb(247, 247, 248)","corduroy-shirt-with-fleece-142-2-black-model-back.jpg":"rgb(240, 240, 240)","corduroy-shirt-with-fleece-142-2-black-back.jpg":"rgb(244, 244, 245)","corduroy-shirt-with-fleece-142-1-beige-model-front.jpg":"rgb(238, 238, 237)","corduroy-shirt-with-fleece-142-1-beige-front.jpg":"rgb(245, 245, 247)","corduroy-shirt-with-fleece-142-1-beige-model-back.jpg":"rgb(237, 238, 236)","corduroy-shirt-with-fleece-142-1-beige-back.jpg":"rgb(245, 245, 247)","corduroy-shirt-141-2-wine-model-front.jpg":"rgb(251, 251, 250)","corduroy-shirt-141-2-wine-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-141-2-wine-back.jpg":"rgb(254, 254, 254)","corduroy-shirt-with-fleece-142-4-navy-model-front.jpg":"rgb(253, 253, 253)","corduroy-shirt-with-fleece-142-4-navy-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-with-fleece-142-4-navy-back.jpg":"rgb(254, 254, 254)","corduroy-shirt-with-fleece-142-6-wine-model-front.jpg":"rgb(253, 253, 253)","corduroy-shirt-with-fleece-142-6-wine-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-with-fleece-142-6-wine-back.jpg":"rgb(254, 254, 254)","corduroy-shirt-with-fleece-142-5-olive-model-front.jpg":"rgb(253, 253, 253)","corduroy-shirt-with-fleece-142-5-olive-front.jpg":"rgb(244, 244, 243)","corduroy-shirt-with-fleece-142-5-olive-back.jpg":"rgb(244, 244, 244)","denim-shirt-0024-dark-blue-model-front.jpg":"rgb(237, 237, 237)","denim-shirt-0024-dark-blue-front.jpg":"rgb(237, 237, 232)","denim-shirt-0024-dark-blue-model-back.jpg":"rgb(237, 237, 236)","denim-shirt-0024-dark-blue-back.jpg":"rgb(253, 253, 253)","corduroy-shirt-0040-fawn-model-front.jpg":"rgb(253, 253, 253)","corduroy-shirt-0040-fawn-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-0040-fawn-model-back.jpg":"rgb(253, 253, 253)","corduroy-shirt-0040-fawn-back.jpg":"rgb(245, 245, 247)","corduroy-shirt-141-black-model-front.jpg":"rgb(200, 199, 197)","corduroy-shirt-141-black-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-141-black-back.jpg":"rgb(253, 253, 253)","corduroy-shirt-141-3-brown-model-front.jpg":"rgb(244, 245, 247)","corduroy-shirt-141-3-brown-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-141-3-brown-back.jpg":"rgb(254, 254, 254)","corduroy-shirt-with-fleece-142-3-brown-model-front.jpg":"rgb(238, 238, 237)","corduroy-shirt-with-fleece-142-3-brown-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-with-fleece-142-3-brown-back.jpg":"rgb(248, 248, 249)","corduroy-shirt-141-4-olive-model-front.jpg":"rgb(217, 215, 211)","corduroy-shirt-141-4-olive-front.jpg":"rgb(254, 254, 254)","corduroy-shirt-141-4-olive-back.jpg":"rgb(254, 254, 254)","corduroy-jacket-173-brown-model-front.jpg":"rgb(234, 235, 234)","corduroy-jacket-173-brown-front.jpg":"rgb(245, 237, 226)","corduroy-jacket-173-brown-model-back.jpg":"rgb(210, 209, 201)","corduroy-jacket-173-brown-back.jpg":"rgb(254, 254, 254)","corduroy-jacket-171-black-model-front.jpg":"rgb(233, 234, 233)","corduroy-jacket-171-black-front.jpg":"rgb(248, 239, 230)","corduroy-jacket-171-black-model-back.jpg":"rgb(222, 223, 218)","corduroy-jacket-171-black-back.jpg":"rgb(253, 253, 253)","corduroy-jacket-172-olive-model-front.jpg":"rgb(230, 231, 230)","corduroy-jacket-172-olive-front.jpg":"rgb(248, 239, 230)","corduroy-jacket-172-olive-back.jpg":"rgb(253, 253, 253)","denim-fur-jacket-167-dark-blue-model-front.jpg":"rgb(254, 254, 254)","denim-fur-jacket-167-dark-blue-front.jpg":"rgb(249, 241, 230)","denim-fur-jacket-167-dark-blue-model-back.jpg":"rgb(205, 201, 193)","denim-fur-jacket-167-dark-blue-back.jpg":"rgb(254, 254, 254)","denim-fur-jacket-163-blue-skin-model-front.jpg":"rgb(254, 254, 254)","denim-fur-jacket-163-blue-skin-front.jpg":"rgb(250, 243, 233)","denim-fur-jacket-163-blue-skin-back.jpg":"rgb(250, 251, 245)","denim-fleece-jacket-169-moon-light-model-front.jpg":"rgb(239, 239, 238)","denim-fleece-jacket-169-moon-light-front.jpg":"rgb(251, 243, 232)","denim-fleece-jacket-169-moon-light-back.jpg":"rgb(251, 251, 251)","denim-jacket-152-coal-grey-model-front.jpg":"rgb(236, 235, 231)","denim-jacket-152-coal-grey-front.jpg":"rgb(249, 241, 231)","denim-jacket-152-coal-grey-back.jpg":"rgb(251, 251, 251)","denim-jacket-164-tinted-blue-model-front.jpg":"rgb(237, 239, 240)","denim-jacket-164-tinted-blue-front.jpg":"rgb(250, 242, 231)","denim-jacket-164-tinted-blue-model-back.jpg":"rgb(173, 201, 219)","denim-jacket-164-tinted-blue-back.jpg":"rgb(253, 253, 253)","hulk-32002-dark-blue-front-Bt0NhxO4.jpg":"rgb(165, 163, 164)","hulk-32002-dark-blue-model-front.jpg":"rgb(242, 241, 246)","hulk-32002-dark-blue-model-back.jpg":"rgb(240, 241, 246)","jazz-3178-ice-berg-front-lYX2jf5X.jpg":"rgb(199, 205, 213)","jazz-3178-ice-berg-model-front.jpg":"rgb(240, 241, 243)","jazz-3178-ice-berg-model-back.jpg":"rgb(240, 240, 242)","jazz-with-fleece-035-light-blue-front-Dkn48N6j.jpg":"rgb(203, 207, 214)","jazz-with-fleece-035-light-blue-model-front.jpg":"rgb(233, 233, 232)","jazz-with-fleece-035-light-blue-model-back.jpg":"rgb(235, 235, 235)","jazz-3180-dark-blue-front-BaJIlRno.jpg":"rgb(167, 166, 170)","jazz-3180-dark-blue-model-front.jpg":"rgb(238, 240, 245)","jazz-3180-dark-blue-model-back.jpg":"rgb(239, 241, 245)","jazz-3200-tinted-indigo-front-C3F__Z1p.jpg":"rgb(178, 175, 173)","jazz-3200-tinted-indigo-model-front.jpg":"rgb(239, 240, 245)","jazz-3200-tinted-indigo-model-back.jpg":"rgb(240, 240, 245)","brawny-5551-tinted-indigo-front-2zlxb7WC.jpg":"rgb(243, 237, 224)","brawny-5551-tinted-indigo-model-front.jpg":"rgb(246, 247, 245)","brawny-5551-tinted-indigo-model-back.jpg":"rgb(248, 248, 248)","jazz-3124-raw-wash-front-DdMGN_zL.jpg":"rgb(238, 231, 220)","jazz-3124-raw-wash-model-front.jpg":"rgb(241, 241, 243)","jazz-3124-raw-wash-model-back.jpg":"rgb(242, 242, 243)","jazz-with-fleece-18014-marvin-blue-front-CftPQ5_l.jpg":"rgb(178, 175, 173)","jazz-with-fleece-18014-marvin-blue-model-front.jpg":"rgb(254, 254, 254)","jazz-with-fleece-18014-marvin-blue-model-back.jpg":"rgb(235, 235, 234)","hulk-32003-mid-blue-front-CAKg8T9G.jpg":"rgb(186, 191, 201)","hulk-32003-mid-blue-model-front.jpg":"rgb(254, 254, 254)","hulk-32003-mid-blue-model-back.jpg":"rgb(254, 254, 254)","brawny-5463-grey-front-CP0iDydS.jpg":"rgb(246, 240, 226)","brawny-5463-grey-model-front.jpg":"rgb(244, 244, 244)","brawny-5463-grey-model-back.jpg":"rgb(244, 244, 244)","jazz-with-fleece-031-blue-ridge-front-CoXrGj-4.jpg":"rgb(236, 230, 220)","jazz-with-fleece-031-blue-ridge-model-front.jpg":"rgb(253, 253, 253)","jazz-with-fleece-031-blue-ridge-model-back.jpg":"rgb(253, 253, 253)","rock-159-dark-indigo-front-29cM2r88.jpg":"rgb(164, 164, 172)","rock-159-dark-indigo-model-front.jpg":"rgb(245, 245, 244)","rock-159-dark-indigo-model-back.jpg":"rgb(253, 253, 253)","brawny-5549-dark-navy-front-biCNLUV2.jpg":"rgb(236, 229, 219)","brawny-5549-dark-navy-model-front.jpg":"rgb(240, 240, 240)","brawny-5549-dark-navy-model-back.jpg":"rgb(240, 240, 239)","jazz-3190-black-front-kM-jb579.jpg":"rgb(146, 142, 135)","jazz-3190-black-model-front.jpg":"rgb(240, 240, 245)","jazz-3190-black-model-back.jpg":"rgb(241, 240, 245)","brawny-5547-dark-indigo-front-DzVynxx4.jpg":"rgb(243, 237, 226)","brawny-5547-dark-indigo-model-front.jpg":"rgb(241, 245, 247)","brawny-5547-dark-indigo-model-back.jpg":"rgb(240, 244, 246)","rock-166-raw-wash-front-BRbm6bB3.jpg":"rgb(240, 233, 222)","rock-166-raw-wash-model-front.jpg":"rgb(253, 253, 253)","rock-166-raw-wash-model-back.jpg":"rgb(253, 253, 253)","jazz-3214-mid-blue-front-bJwElJGD.jpg":"rgb(170, 173, 180)","jazz-3214-mid-blue-model-front.jpg":"rgb(227, 229, 229)","jazz-3214-mid-blue-model-back.jpg":"rgb(224, 227, 227)","jazz-3214-mid-blue-back-iZx6FK9d.jpg":"rgb(157, 161, 167)","brawny-5462-navy-model-front.jpg":"rgb(246, 246, 248)","brawny-5462-navy-front-C06oYZ3y.jpg":"rgb(243, 236, 224)","brawny-5462-navy-model-back.jpg":"rgb(253, 253, 253)","joggers-2001-black-front-BLGAVp8G.jpg":"rgb(244, 238, 226)","joggers-2001-black-model-front.jpg":"rgb(253, 253, 253)","joggers-2001-black-model-back.jpg":"rgb(255, 255, 255)","jazz-with-fleece-028-grease-black-front-DOkzeAmC.jpg":"rgb(156, 151, 144)","jazz-with-fleece-028-grease-black-model-front.jpg":"rgb(254, 254, 254)","jazz-with-fleece-028-grease-black-model-back.jpg":"rgb(254, 254, 254)","rock-163-dark-navy-front-DsjI4Vv3.jpg":"rgb(196, 191, 184)","rock-163-dark-navy-model-front.jpg":"rgb(245, 245, 247)","rock-163-dark-navy-model-back.jpg":"rgb(247, 247, 247)","joggers-2002-indigo-front-D73MwCnL.jpg":"rgb(245, 238, 227)","joggers-2002-indigo-model-front.jpg":"rgb(240, 240, 245)","joggers-2002-indigo-model-back.jpg":"rgb(240, 240, 245)","jazz-with-fleece-033-mid-blue-front-CnuwJajr.jpg":"rgb(167, 167, 170)","jazz-with-fleece-033-mid-blue-model-front.jpg":"rgb(254, 254, 254)","jazz-with-fleece-033-mid-blue-model-back.jpg":"rgb(254, 254, 254)","joggers-2003-tinted-indigo-front-TP3CQqeO.jpg":"rgb(244, 238, 227)","joggers-2003-tinted-indigo-model-front.jpg":"rgb(248, 248, 247)","joggers-2003-tinted-indigo-model-back.jpg":"rgb(248, 248, 247)","hulk-32004-ice-berg-front-qrKdcgax.jpg":"rgb(198, 203, 210)","hulk-32004-ice-berg-model-front.jpg":"rgb(235, 235, 233)","hulk-32004-ice-berg-model-back.jpg":"rgb(254, 254, 254)","brawny-5484-black-front-iEUBJP8Y.jpg":"rgb(242, 236, 224)","brawny-5484-black-model-front.jpg":"rgb(243, 243, 243)","brawny-5484-black-model-back.jpg":"rgb(254, 254, 254)","brawny-5464-off-white-front-CLgSl1gR.jpg":"rgb(249, 242, 230)","brawny-5464-off-white-model-front.jpg":"rgb(247, 247, 247)","brawny-5464-off-white-model-back.jpg":"rgb(247, 247, 247)","hulk-32001-coal-front-TbEBk64t.jpg":"rgb(178, 172, 164)","hulk-32001-coal-model-front.jpg":"rgb(250, 250, 250)","hulk-32001-coal-model-back.jpg":"rgb(254, 254, 254)","brawny-5461-black-front-BE35mDq-.jpg":"rgb(245, 238, 226)","brawny-5461-black-model-front.jpg":"rgb(243, 244, 246)","brawny-5461-black-model-back.jpg":"rgb(243, 244, 246)"};

function getImageDim(src) {
  if (!src) return [800, 1024];
  const filename = src.split("?")[0].split("/").pop();
  return IMG_DIMS[filename] || [800, 1024];
}

function sampleImageBgColor(img) {
  try {
    const nw = img.naturalWidth;
    const nh = img.naturalHeight;
    if (!nw || !nh) return "#ffffff";
    const cv = document.createElement("canvas");
    cv.width = nw;
    cv.height = nh;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    if (!ctx) return "#ffffff";
    ctx.drawImage(img, 0, 0, nw, nh);
    const p1 = ctx.getImageData(2, 2, 1, 1).data;
    const p2 = ctx.getImageData(nw - 3, 2, 1, 1).data;
    const p3 = ctx.getImageData(2, nh - 3, 1, 1).data;
    const p4 = ctx.getImageData(nw - 3, nh - 3, 1, 1).data;
    const r = Math.round((p1[0] + p2[0] + p3[0] + p4[0]) / 4);
    const g = Math.round((p1[1] + p2[1] + p3[1] + p4[1]) / 4);
    const b = Math.round((p1[2] + p2[2] + p3[2] + p4[2]) / 4);
    return `rgb(${r}, ${g}, ${b})`;
  } catch (err) {
    return "#ffffff";
  }
}

function applyImageFrame(img) {
  if (!img) return;
  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  if (!nw || !nh) return;

  const frameRatio = 3 / 4; // 0.75
  const imgRatio = nw / nh;
  const diff = Math.abs(imgRatio - frameRatio) / frameRatio;
  const fig = img.closest(".pdp-fig");

  if (diff <= 0.12) {
    // Within ~12% of frame ratio: fill frame with cover, center top
    img.classList.remove("contain");
    img.style.objectFit = "cover";
    img.style.objectPosition = "center top";
    if (fig) fig.style.backgroundColor = "#ffffff";
  } else {
    // Differs by more than 12%: contain centered, sample background
    img.classList.add("contain");
    img.style.objectFit = "contain";
    img.style.objectPosition = "center center";

    let bg = sampleImageBgColor(img);
    if (!bg || bg === "rgb(0, 0, 0)") {
      const filename = img.src.split("?")[0].split("/").pop();
      bg = IMG_BG[filename] || "#ffffff";
    }
    if (fig) fig.style.backgroundColor = bg;
  }
}
window.applyImageFrame = applyImageFrame;

function renderGalleryImages(p) {
  const imgs = p.images || [];
  const frameRatio = 3 / 4; // 0.75
  return imgs.map((src, i) => {
    const [w, h] = getImageDim(src);
    const loading = i === 0 ? 'loading="eager"' : 'loading="lazy"';
    const fetchpriority = i === 0 ? ' fetchpriority="high"' : '';
    const filename = src.split("?")[0].split("/").pop();

    const ratio = (w && h) ? (w / h) : frameRatio;
    const diff = Math.abs(ratio - frameRatio) / frameRatio;
    const isOutlier = diff > 0.12;
    const initialClass = isOutlier ? "pdp-img contain" : "pdp-img";
    const initialBg = isOutlier ? (IMG_BG[filename] || "#ffffff") : "#ffffff";
    const bgStyle = initialBg !== "#ffffff" ? ` style="background-color: ${initialBg};"` : "";

    return `<figure class="pdp-fig"${bgStyle}><img src="${src}" class="${initialClass}" alt="${esc(p.name)} — view ${i + 1}" width="${w}" height="${h}" ${loading}${fetchpriority} onload="window.applyImageFrame && window.applyImageFrame(this)" onerror="this.onerror=null;const f=this.closest('.pdp-fig');if(f)f.style.backgroundColor='#ffffff';" /></figure>`;
  }).join("");
}

function renderSizeGuideModal(p) {
  const isTops = p.categories[0] === "shirts" || p.categories[0] === "jackets";
  return `
    <div class="sg-modal" id="sizeGuideModal" aria-hidden="true">
      <div class="sg-backdrop" id="sizeGuideBackdrop"></div>
      <div class="sg-dialog" role="dialog" aria-modal="true" aria-labelledby="sgTitle">
        <div class="sg-header">
          <h3 id="sgTitle">${isTops ? "Tops Size Guide" : "Bottoms Size Guide"} (Inches)</h3>
          <button type="button" class="sg-close" id="sizeGuideClose" aria-label="Close size guide">&times;</button>
        </div>
        <table class="sg-table">
          <thead>
            ${isTops ? `
              <tr><th>Size</th><th>Chest</th><th>Length</th><th>Shoulder</th><th>Sleeve</th></tr>
            ` : `
              <tr><th>Size</th><th>Waist</th><th>Inseam</th><th>Front Rise</th><th>Thigh</th></tr>
            `}
          </thead>
          <tbody>
            ${isTops ? `
              <tr><td>S</td><td>38</td><td>28</td><td>17.5</td><td>24.5</td></tr>
              <tr><td>M</td><td>40</td><td>29</td><td>18.0</td><td>25.0</td></tr>
              <tr><td>L</td><td>42</td><td>30</td><td>18.5</td><td>25.5</td></tr>
              <tr><td>XL</td><td>44</td><td>30.5</td><td>19.0</td><td>26.0</td></tr>
              <tr><td>2XL</td><td>46</td><td>31</td><td>19.5</td><td>26.5</td></tr>
              <tr><td>3XL</td><td>48</td><td>31.5</td><td>20.0</td><td>27.0</td></tr>
            ` : `
              <tr><td>30</td><td>30</td><td>31</td><td>11.0</td><td>24</td></tr>
              <tr><td>32</td><td>32</td><td>31.5</td><td>11.5</td><td>25</td></tr>
              <tr><td>34</td><td>34</td><td>32</td><td>12.0</td><td>26</td></tr>
              <tr><td>36</td><td>36</td><td>32</td><td>12.5</td><td>27</td></tr>
              <tr><td>38</td><td>38</td><td>32.5</td><td>13.0</td><td>28</td></tr>
              <tr><td>40</td><td>40</td><td>32.5</td><td>13.5</td><td>29</td></tr>
              <tr><td>42</td><td>42</td><td>33</td><td>14.0</td><td>30</td></tr>
              <tr><td>44</td><td>44</td><td>33</td><td>14.5</td><td>31</td></tr>
            `}
          </tbody>
        </table>
        <p class="sg-note">Measurements are in inches. Fits true to size. If between sizes, choose the larger size for a relaxed drape.</p>
      </div>
    </div>
  `;
}

/* ---------- Product Detail Page (PDP) ---------- */
function product(handle) {
  const p = byHandle.get(handle);
  if (!p) return notFound();
  const fam = getFamilyKey(p);
  const familyTitle = FAMILY_TITLES[fam] || p.type.toUpperCase();
  const siblings = products.filter((x) => getFamilyKey(x) === fam);
  const otherFamPicks = products.filter((x) => x.handle !== p.handle && getFamilyKey(x) !== fam && x.categories[0] === p.categories[0]);
  const otherCatPicks = products.filter((x) => x.categories[0] !== p.categories[0]);
  const picks = [...otherFamPicks, ...otherCatPicks].slice(0, 4);

  return `
    <section class="pdp" id="pdpContainer">
      <div class="pdp-gallery" id="pdpGallery">
        ${renderGalleryImages(p)}
      </div>
      <div class="pdp-info">
        <h1 class="pdp-title">${esc(familyTitle)}</h1>
        <p class="pdp-price" id="pdpPrice">${inr(p.price)}</p>
        <p class="pdp-ship-note">Free shipping over ₹1,999</p>

        <p class="pdp-color-label">COLOUR: <span id="pdpColorName">${esc(p.color || "")}</span></p>

        <div class="pdp-swatches" id="pdpSwatches" role="radiogroup" aria-label="Available Colours">
          ${siblings.map((s) => `
            <a href="/product/${s.handle}"
               class="pdp-swatch${s.handle === p.handle ? " active" : ""}"
               data-handle="${s.handle}"
               aria-label="${esc(s.color || s.name)}"
               title="${esc(s.color || s.name)}">
              <img src="${s.images[0]}" alt="${esc(s.color || s.name)}" loading="lazy" />
            </a>
          `).join("")}
        </div>

        <div class="pdp-sizes-grid" id="sizes" role="radiogroup" aria-label="Select Size">
          ${p.sizes.map((s) => `
            <button type="button" class="pdp-size-btn" data-size="${s}" role="radio" aria-checked="false">${s}</button>
          `).join("")}
        </div>

        <div class="pdp-fit-row">
          <span class="pdp-fit-name" id="pdpFitName">${getFitLabel(p)}</span>
          <button type="button" class="pdp-size-guide-btn" id="pdpSizeGuideBtn" aria-label="Open size guide">${getSizeRange(p)}</button>
        </div>

        <button class="pdp-add-btn" id="addBtn" type="button" data-handle="${p.handle}" ${p.inStock === false ? "disabled" : ""}>
          ${p.inStock === false ? "Sold out" : "Add to bag"}
        </button>
        <p class="pdp-note" id="addNote" aria-live="polite"></p>

        <p class="pdp-desc" id="pdpDesc">${esc(p.description)}</p>
        <ul class="pdp-details" id="pdpDetails">
          ${renderDetailRows(p)}
        </ul>

        <div class="pdp-bottom-row">
          <span class="pdp-style-no" id="pdpStyleNo">Style no. ${p.styleNo}</span>
          <span class="pdp-origin">CUT AND SEWN IN DELHI</span>
        </div>
      </div>
    </section>
    ${renderSizeGuideModal(p)}
    ${picks.length ? `
    <section class="section" style="padding-top:clamp(48px,6vw,96px);padding-left:var(--gutter);padding-right:var(--gutter)">
      <div class="section-head rv" style="margin-bottom:28px"><h2 style="font-size:clamp(20px,2vw,32px);font-weight:600;text-transform:uppercase">You may also like</h2></div>
      <div class="grid">${picks.map(card).join("")}</div>
    </section>` : ""}`;
}

function bindProductPage(p) {
  let currentProduct = p;
  let chosenSize = null;
  const gallery = document.getElementById("pdpGallery");
  const swatches = document.getElementById("pdpSwatches");
  const sizes = document.getElementById("sizes");
  const addBtn = document.getElementById("addBtn");
  const note = document.getElementById("addNote");
  const priceEl = document.getElementById("pdpPrice");
  const colorNameEl = document.getElementById("pdpColorName");
  const fitNameEl = document.getElementById("pdpFitName");
  const sizeGuideBtn = document.getElementById("pdpSizeGuideBtn");
  const styleNoEl = document.getElementById("pdpStyleNo");
  const descEl = document.getElementById("pdpDesc");
  const detailsEl = document.getElementById("pdpDetails");
  const modal = document.getElementById("sizeGuideModal");
  const modalClose = document.getElementById("sizeGuideClose");
  const modalBackdrop = document.getElementById("sizeGuideBackdrop");
  const infoPanel = document.querySelector(".pdp-info");

  if (infoPanel) {
    infoPanel.scrollTop = 0;
    infoPanel.addEventListener("focusin", (e) => {
      const el = e.target;
      if (el && infoPanel.contains(el)) {
        el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });
  }

  if (gallery) {
    gallery.querySelectorAll(".pdp-fig img").forEach((img) => {
      if (img.complete && img.naturalWidth) {
        applyImageFrame(img);
      }
    });
  }

  // Size Guide open/close
  if (sizeGuideBtn && modal) {
    sizeGuideBtn.addEventListener("click", () => {
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
    const closeModal = () => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    };
    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  // Size buttons click
  if (sizes) {
    sizes.addEventListener("click", (e) => {
      const b = e.target.closest(".pdp-size-btn");
      if (!b || b.disabled || b.classList.contains("disabled")) return;
      chosenSize = b.dataset.size;
      sizes.querySelectorAll(".pdp-size-btn").forEach((x) => {
        const isSelected = x === b;
        x.classList.toggle("active", isSelected);
        x.setAttribute("aria-checked", isSelected ? "true" : "false");
      });
      if (note) note.textContent = "";
    });
  }

  // Swatch click
  if (swatches) {
    swatches.addEventListener("click", (e) => {
      const swatch = e.target.closest(".pdp-swatch");
      if (!swatch) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const targetHandle = swatch.dataset.handle;
      if (!targetHandle || targetHandle === currentProduct.handle) return;

      const next = byHandle.get(targetHandle);
      if (!next) return;
      currentProduct = next;

      // Update browser URL and title
      history.pushState(null, "", "/product/" + next.handle);
      document.title = titleFor(["product", next.handle]);

      // Update Gallery
      if (gallery) {
        gallery.innerHTML = renderGalleryImages(next);
        gallery.scrollLeft = 0;
        gallery.querySelectorAll(".pdp-fig img").forEach((img) => {
          if (img.complete && img.naturalWidth) {
            applyImageFrame(img);
          }
        });
        const galleryTop = gallery.getBoundingClientRect().top + window.scrollY - 80;
        if (window.scrollY > galleryTop) {
          window.scrollTo({ top: Math.max(0, galleryTop), behavior: "smooth" });
        }
      }

      // Reset right panel scroll to top
      if (infoPanel) {
        infoPanel.scrollTop = 0;
      }

      // Update Swatches active state
      swatches.querySelectorAll(".pdp-swatch").forEach((s) => {
        s.classList.toggle("active", s.dataset.handle === next.handle);
      });

      // Update Info
      if (priceEl) priceEl.textContent = inr(next.price);
      if (colorNameEl) colorNameEl.textContent = next.color || "";
      if (fitNameEl) fitNameEl.textContent = getFitLabel(next);
      if (sizeGuideBtn) sizeGuideBtn.textContent = getSizeRange(next);
      if (styleNoEl) styleNoEl.textContent = "Style no. " + next.styleNo;
      if (descEl) descEl.textContent = next.description || "";
      if (detailsEl) detailsEl.innerHTML = renderDetailRows(next);

      // Update Sizes
      if (sizes) {
        sizes.innerHTML = next.sizes.map((s) => `
          <button type="button" class="pdp-size-btn${s === chosenSize ? " active" : ""}" data-size="${s}" role="radio" aria-checked="${s === chosenSize ? "true" : "false"}">${s}</button>
        `).join("");
        if (!next.sizes.includes(chosenSize)) {
          chosenSize = null;
        }
      }

      // Update Add Button
      if (addBtn) {
        addBtn.dataset.handle = next.handle;
        if (next.inStock === false) {
          addBtn.disabled = true;
          addBtn.textContent = "Sold out";
        } else {
          addBtn.disabled = false;
          addBtn.textContent = "Add to bag";
        }
      }
      if (note) note.textContent = "";
    });
  }

  // Add to Bag click
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      if (!chosenSize) {
        if (note) note.textContent = "Choose a size first.";
        return;
      }
      addToBag(addBtn.dataset.handle, chosenSize);
      if (note) note.textContent = "";
      openBag();
    });
  }
}

function notFound() {
  return `
    <section class="page" style="text-align:center;padding:120px var(--gutter)">
      <h1 class="page-title">Page not found</h1>
      <p style="margin:0 0 32px;color:var(--g-soft)">The piece or page you were looking for doesn't exist.</p>
      <a class="btn" href="/shop" data-link>Back to shop</a>
    </section>`;
}

/* ---------- Router & Navigation ---------- */
function render() {
  const url = new URL(location.href);
  const parts = url.pathname.split("/").filter(Boolean);
  let html;

  if (!parts.length || parts[0] === "home" || parts[0] === "home2" || parts[0] === "dark") {
    html = home2();
  } else if ((parts[0] === "shop" || parts[0] === "category") && (!parts[1] || CATEGORIES.some((c) => c.slug === parts[1]))) {
    html = shop(parts[1], url.searchParams.get("sort") || "featured", url.searchParams.get("type") || "");
  } else if (parts[0] === "product" && parts[1]) {
    html = product(parts[1]);
  } else if (parts[0] === "about" || /^about[0-9]+$/.test(parts[0])) {
    html = about7();
  } else if (parts[0] === "lookbook" || /^lookbook[0-9]+$/.test(parts[0])) {
    html = lookbook10();
  } else if (parts[0] === "contact2") {
    html = contact2();
  } else if (parts[0] === "contact" || /^contact[0-9]+$/.test(parts[0])) {
    html = contact11();
  } else if (parts[0] === "shipping") {
    html = renderShippingPage();
  } else if (parts[0] === "returns") {
    html = renderReturnsPage();
  } else if (parts[0] === "size-guide" || parts[0] === "sizeguide") {
    html = renderSizeGuidePage();
  } else if (parts[0] === "faqs" || parts[0] === "faq") {
    html = renderFaqsPage();
  } else {
    html = notFound();
  }

  app.innerHTML = html;
  document.body.classList.toggle("h2dark", parts[0] === "contact" || parts[0] === "contact11" || parts[0] === "lookbook9");
  document.title = titleFor(parts);

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    if (parts[0] === "shipping") metaDesc.content = "Vintage Blue shipping policy, domestic delivery timelines, and shipping FAQs.";
    else if (parts[0] === "returns") metaDesc.content = "Vintage Blue 15-day return and size exchange policy, instructions, and FAQs.";
    else if (parts[0] === "size-guide" || parts[0] === "sizeguide") metaDesc.content = "Vintage Blue sizing tables and measurement guide for denim, cargos, pants, shirts, and jackets.";
    else if (parts[0] === "faqs" || parts[0] === "faq") metaDesc.content = "Frequently asked questions about Vintage Blue orders, shipping, returns, sizing, fabrics, and care.";
    else metaDesc.content = "Vintage Blue — heritage denim, cut and sewn in Delhi since 2006.";
  }

  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    const active = ("/" + parts[0] === href) ||
                   (parts[0] === "shop" && href === "/shop") ||
                   ((parts[0] === "about" || parts[0] === "about7") && href === "/about") ||
                   ((parts[0] === "lookbook" || parts[0] === "lookbook10" || parts[0] === "lookbook8") && href === "/lookbook") ||
                   ((parts[0] === "contact" || parts[0] === "contact11") && href === "/contact");
    a.classList.toggle("active", Boolean(active));
  });

  closeMenu();
  bindPage();
  observeReveals();
  onScroll();
}

function titleFor(parts) {
  if (parts[0] === "product") {
    const p = byHandle.get(parts[1]);
    if (p) return `${p.name} — Vintage Blue`;
  }
  if (parts[0] === "shop" || parts[0] === "category") return `${CATEGORIES.find((c) => c.slug === parts[1])?.label ?? "Shop"} — Vintage Blue`;
  if (/^about[0-9]*$/.test(parts[0] || "")) return "About — Vintage Blue";
  if (/^contact[0-9]*$/.test(parts[0] || "")) return "Contact — Vintage Blue";
  if (/^lookbook[0-9]*$/.test(parts[0] || "")) return "Lookbook — Vintage Blue";
  if (parts[0] === "shipping") return "Shipping — Vintage Blue";
  if (parts[0] === "returns") return "Returns — Vintage Blue";
  if (parts[0] === "size-guide" || parts[0] === "sizeguide") return "Size Guide — Vintage Blue";
  if (parts[0] === "faqs" || parts[0] === "faq") return "FAQs — Vintage Blue";
  return "Vintage Blue";
}

function go(href) {
  history.pushState(null, "", href);
  render();
  window.scrollTo(0, 0);
}

document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-link]");
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
  e.preventDefault();
  closeBag();
  go(a.getAttribute("href"));
});

window.addEventListener("popstate", render);

function flash(btn, html, ms) {
  const before = btn.innerHTML;
  btn.innerHTML = html;
  btn.classList.add("added");
  setTimeout(() => { btn.innerHTML = before; btn.classList.remove("added"); }, ms);
}

function bindPage() {
  bindHome2();
  bindAbout7();
  bindContact();
  bindInfoPageAccordions();

  const lb = document.getElementById("lookbook");
  if (lb) {
    lb.addEventListener("click", (e) => {
      const one = e.target.closest("[data-add]");
      const all = e.target.closest("[data-add-all]");
      if (one) {
        addToBag(one.dataset.add, "M");
        flash(one, `${tick} Added`, 1800);
      } else if (all) {
        all.dataset.addAll.split(",").forEach((h) => addToBag(h, "M"));
        flash(all, `${tick} Both added · size M`, 2400);
      }
    });
  }

  document.querySelectorAll("video[autoplay]").forEach((v) => {
    v.muted = true;
    v.play().catch(() => {});
  });

  const sort = document.getElementById("sort");
  if (sort) {
    sort.addEventListener("change", () => {
      const u = new URL(location.href);
      sort.value === "featured" ? u.searchParams.delete("sort") : u.searchParams.set("sort", sort.value);
      history.replaceState(null, "", u.pathname + u.search);
      render();
    });
  }

  // Product Detail Page binding
  const pdpContainer = document.getElementById("pdpContainer");
  if (pdpContainer) {
    const url = new URL(location.href);
    const parts = url.pathname.split("/").filter(Boolean);
    const p = byHandle.get(parts[1]);
    if (p) bindProductPage(p);
  }
}

/* ---------- Scroll Effects & Parallax ---------- */
let io;
function observeReveals() {
  io?.disconnect();
  io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("in"), io.unobserve(en.target))),
    { rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));
}

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function onScroll() {
  nav.classList.toggle("solid", window.scrollY > 8);
  if (reduceMotion) return;
  const y = Math.min(window.scrollY, 900);
  document.querySelectorAll("[data-par]").forEach((el) => {
    el.style.transform = `translate3d(0, ${y * +el.dataset.par}px, 0)`;
    if (el.hasAttribute("data-fade")) el.style.opacity = Math.max(0, 1 - y / 560);
  });
  document.querySelectorAll("[data-par-rel]").forEach((el) => {
    const r = el.parentElement.getBoundingClientRect();
    const off = r.top + r.height / 2 - innerHeight / 2;
    el.style.transform = `translate3d(0, ${-off * +el.dataset.parRel}px, 0)`;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Mobile Menu ---------- */
const menuBtn = document.getElementById("menuBtn");
function closeMenu() {
  nav.classList.remove("menu-open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "Menu";
}
menuBtn.addEventListener("click", () => {
  const open = !nav.classList.contains("menu-open");
  nav.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Close" : "Menu";
});

/* ---------- Bag & Cart Operations ---------- */
const KEY = "vb-bag";
let bag = [];
try {
  bag = JSON.parse(localStorage.getItem(KEY) || "[]");
} catch {
  bag = [];
}
let checkedOut = false;

function saveBag() {
  try {
    localStorage.setItem(KEY, JSON.stringify(bag));
  } catch {}
  renderBag();
}

function addToBag(handle, size) {
  const line = bag.find((l) => l.handle === handle && l.size === size);
  line ? line.qty++ : bag.push({ handle, size, qty: 1 });
  checkedOut = false;
  saveBag();
}

const bagEl = document.getElementById("bag");
const scrim = document.getElementById("bagScrim");
function openBag() {
  bagEl.classList.add("open");
  bagEl.setAttribute("aria-hidden", "false");
  scrim.hidden = false;
}
function closeBag() {
  bagEl.classList.remove("open");
  bagEl.setAttribute("aria-hidden", "true");
  scrim.hidden = true;
}

document.getElementById("bagOpen").addEventListener("click", openBag);
document.getElementById("bagClose").addEventListener("click", closeBag);
scrim.addEventListener("click", closeBag);

function renderBag() {
  const count = bag.reduce((n, l) => n + l.qty, 0);
  document.getElementById("bagCount").textContent = count;
  const body = document.getElementById("bagBody");
  const foot = document.getElementById("bagFoot");

  if (checkedOut) {
    body.innerHTML = `<div class="bag-done"><h3>Thank you.</h3><p>Your order is confirmed. This is a demo checkout, so nothing was charged.</p><a class="link-line" href="/shop" data-link>Keep browsing</a></div>`;
    foot.innerHTML = "";
    return;
  }
  if (!bag.length) {
    body.innerHTML = `<div class="bag-empty"><p>Your bag is empty.</p><a class="link-line" href="/shop" data-link>Start with denim</a></div>`;
    foot.innerHTML = "";
    return;
  }
  const lines = bag.map((l, i) => {
    const p = byHandle.get(l.handle);
    return { ...l, p, idx: i };
  }).filter((l) => l.p);

  body.innerHTML = lines
    .map(
      (l) => `
      <div class="bag-line">
        <div class="bag-line-img"><img src="${l.p.images[0]}" alt="${esc(l.p.name)}" /></div>
        <div class="bag-line-info">
          <strong>${esc(l.p.name.split("—")[0])}</strong>
          <span>${esc(colorOf(l.p))} · Size ${l.size}</span>
          <div class="bag-qty">
            <button type="button" data-q="${l.idx}" data-d="-1" aria-label="Decrease quantity">−</button>
            <span>${l.qty}</span>
            <button type="button" data-q="${l.idx}" data-d="1" aria-label="Increase quantity">+</button>
          </div>
          <div><button type="button" class="bag-remove" data-r="${l.idx}">Remove</button></div>
        </div>
        <div>${inr(l.p.price * l.qty)}</div>
      </div>`
    )
    .join("");

  const total = lines.reduce((n, l) => n + l.p.price * l.qty, 0);
  const freeShipThreshold = 2999;
  const shipNote = total >= freeShipThreshold ? "Free shipping on this order." : `Add ${inr(freeShipThreshold - total)} more for free shipping.`;

  foot.innerHTML = `
    <div class="bag-total"><span>Subtotal</span><span>${inr(total)}</span></div>
    <p class="bag-ship">${shipNote}</p>
    <button class="btn" type="button" id="checkout">Checkout</button>`;
}

document.getElementById("bagBody").addEventListener("click", (e) => {
  const q = e.target.closest("[data-q]");
  const r = e.target.closest("[data-r]");
  if (q) {
    const line = bag[+q.dataset.q];
    line.qty += +q.dataset.d;
    if (line.qty < 1) bag.splice(+q.dataset.q, 1);
    saveBag();
  } else if (r) {
    bag.splice(+r.dataset.r, 1);
    saveBag();
  }
});

/* ---------- Checkout Integration (Shopify Backend) ---------- */
document.getElementById("bagFoot").addEventListener("click", async (e) => {
  const btn = e.target.closest("#checkout");
  if (!btn || btn.disabled) return;
  if (!bag.length) return;

  btn.disabled = true;

  try {
    const items = bag.map((l) => ({
      handle: l.handle,
      size: l.size,
      quantity: l.qty || 1
    }));

    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items })
    });

    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.checkoutUrl) {
      throw new Error(data?.error || "Checkout could not be created. Please try again.");
    }

    window.location.href = data.checkoutUrl;
  } catch (err) {
    btn.disabled = false;
    alert(err.message || "Checkout is temporarily unavailable. Please try again.");
  }
});

/* ---------- Boot ---------- */
fetch("/data/products.json?v=104")
  .then((r) => r.json())
  .then((data) => {
    products = data;
    data.forEach((p) => byHandle.set(p.handle, p));
    renderBag();
    render();
  });

/* ---------- Mobile guarded enhancements (<=768px only) ---------- */
if (typeof window !== "undefined" && window.matchMedia) {
  const mqlMobile = window.matchMedia("(max-width: 768px)");
  const syncMobileState = () => {
    if (!mqlMobile.matches) {
      document.body.classList.remove("mobile-scroll-lock");
      if (typeof closeMenu === "function" && nav.classList.contains("menu-open")) {
        closeMenu();
      }
      return;
    }
    const isMenuOpen = nav.classList.contains("menu-open");
    const isBagOpen = typeof bagEl !== "undefined" && bagEl.classList.contains("open");
    if (isMenuOpen || isBagOpen) {
      document.body.classList.add("mobile-scroll-lock");
    } else {
      document.body.classList.remove("mobile-scroll-lock");
    }
  };

  const navObserver = new MutationObserver(syncMobileState);
  navObserver.observe(nav, { attributes: true, attributeFilter: ["class"] });
  if (typeof bagEl !== "undefined") {
    const bagObserver = new MutationObserver(syncMobileState);
    bagObserver.observe(bagEl, { attributes: true, attributeFilter: ["class"] });
  }

  if (mqlMobile.addEventListener) {
    mqlMobile.addEventListener("change", syncMobileState);
  } else if (mqlMobile.addListener) {
    mqlMobile.addListener(syncMobileState);
  }
}
