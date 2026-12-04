window.EMPIRE_JS_OK = true;   // lets index.html check that this file was found

/* =================  EDIT HERE  ================= */
var WHATSAPP = "";                 // digits only with country code, e.g. "233201234567". Empty hides the WhatsApp button.
var PAYSTACK_PUBLIC_KEY = "";      // your Paystack public key (pk_test_... or pk_live_...). Empty = card payments are OFF.
var MOMO = { network: "", number: "", name: "" };   // shown at checkout while card payments are off, e.g. { network: "MTN MoMo", number: "024 000 0000", name: "Empire Seige" }

/* Prices are written in Ghana cedis (GH₵). The switch in the top bar shows them in naira too.
   PLACEHOLDER: set CURRENCY_RATES.NGN to today's rate = how many naira equal GH₵1. */
var CURRENCY_RATES = { GHS: 1, NGN: 100 };
var DELIVERY_FEE = 30;             // GH₵ per order. PLACEHOLDER: set your real delivery fee.

/* The Houses stay the same across collections. */
var HOUSES = {
  v: { id: "v", prefix: "SQ", name: "Squadron Leaders", short: "Squadron Leader", strength: "Energy",   glyph: "tri",
       line: "You walk in first and the room reorganises around you.", reward: "A VIP ticket to the next Empire Seige night, at the regular ticket price." },
  a: { id: "a", prefix: "AR", name: "The Architects",   short: "Architect",       strength: "Vision",   glyph: "dia",
       line: "You see the whole board. Nothing you do is an accident.", reward: "Access to the next collection one week before anyone else." },
  g: { id: "g", prefix: "GH", name: "The Ghosts",       short: "Ghost",           strength: "Presence", glyph: "circ",
       line: "You say less and miss nothing. People feel you before they see you.", reward: "The Vault: one piece only Ghosts can buy." }
};
var GOAL = 300;                          // House points needed to unlock the House reward
var POINTS = { order: 10, reserve: 5 };  // points per piece: 10 for a full purchase, 5 for a reservation
var REFERRAL = { you: 25, friend: 25 };  // bonus points when a friend's code is used on your first order
var REWARDS = [                          // each reward can be used once per customer. "pts" is the points balance that unlocks it.
  { id: "sticker",  pts: 50,  kind: "sticker",  name: "Free sticker pack" },
  { id: "delivery", pts: 100, kind: "delivery", name: "Free delivery" },
  { id: "discount", pts: 120, kind: "discount", name: "GH₵30 off your next order", value: 30 },
  { id: "ticket",   pts: 250, kind: "ticket",   name: "Free event ticket" }
];
var SCORE = { v: 0, a: 0, g: 0 };        // House totals from confirmed orders. Update, then republish. (Server will do this later.)
var PAIR_PERK = "Duo bonus: " + REFERRAL.you + " points for you when you use a friend's code on your first order.";
var COMBOS = {
  vv: ["Double Front Row", "Two people, zero apology. The room has no chance."],
  av: ["Fire and Blueprint", "One lights it, one plans it. That is how an empire starts."],
  gv: ["Thunder and Shadow", "One is loud, one is silent. Both get heard."],
  aa: ["Two Masterminds", "Every move is planned. Even the spontaneous ones."],
  ag: ["Plan and Silence", "Nobody sees it coming, including you."],
  gg: ["Quiet Riot", "It is calm until it is not."]
};
var QUIZ = [
  { q: "Someone tells you to calm down.", a: [["Calm down? Never.", "v"], ["I hear them out, then do it my way.", "a"], ["I nod and walk off.", "g"]] },
  { q: "You walk into the party.", a: [["Front row, no apology.", "v"], ["Corner with the best view.", "a"], ["I wait for the crowd to thin.", "g"]] },
  { q: "Pick your kind of stubborn.", a: [["Loud", "v"], ["Strategic", "a"], ["Silent", "g"]] }
];
var STATUSES = ["Order received", "Payment confirmed", "Processing", "Preparing and packaging", "Dispatched", "Delivered"];

/* Text for "Downloading your stubbornness" (shown after the hold) and for Our Story. */
var DECODE = ["FREEDOM.", "CULTURE.", "YOUTH.", "REBELLION.", "Hold the stubbornness. Wear the stubbornness.", "Like a crown."];
var STORY = {
  from: "EMPIRE WRLD", to: "EMPIRE SEIGE",
  paras: [
    "It started as Empire Wrld.",
    "The icon carries that start forward. A snake eating its own tail is an ouroboros, a Greek symbol of growth, like an evolution. We joined it with an infinity shape and it became growth forever.",
    "Empire Seige is a lifestyle brand and culture movement that inspires young people to live authentically. A group of rebels refusing to be conformed by society and fighting for freedom, bridging cultures through fashion, music, art, parties and events, and meaningful conversations and connections.",
    "Our mission: to empower people to wear their stubbornness, and to encourage people to hold the stubbornness. Like a crown.",
    "FREEDOM. CULTURE. YOUTH. REBELLION."
  ]
};

/* ===== THE EMPIRE EXPERIENCE: one entry per night. Each gets its own page at #event-<id> and its own gallery. =====
   photos: put image files in images/events/<id>/ and list them here, e.g. ["images/events/amapiano-rush/1.jpg", "images/events/amapiano-rush/2.jpg"]
   date / where / desc are optional. They show only when filled in. */
var EVENTS = [
  { id: "amapiano-rush",  title: "Amapiano Rush",  date: "", where: "", desc: "", photos: [] },
  { id: "ultra-prime",    title: "Ultra Prime",    date: "", where: "", desc: "", photos: [] },
  { id: "big-bang",       title: "Big Bang",       date: "", where: "", desc: "", photos: [] },
  { id: "notorious-city", title: "Notorious City", date: "", where: "", desc: "", photos: [] }
];

/* ===== HOW TO EDIT PRODUCTS =====
   Every product is one block inside "products: [ ... ]" further down:
     id: unique short name, no spaces      kind: only used for the drawn placeholder
     ch: small label                       name / blurb: title and one line
     images: ["images/products/x.jpg", ...]  photos (slides, in order)
     sizes: [ { id, name, price } ]        price = full price in GH₵
     deposit: 100                          OPTIONAL. Adds a "Reserve" option: pay this now, the rest later (per piece)
     custom: { label, max }                OPTIONAL. Adds a free personalisation box
     styles: [ { id, name, bg, images } ]  OPTIONAL colours
     soon: true                            OPTIONAL. Shows "Coming soon" with no buy button
   PLACEHOLDER prices are marked below. Replace them with your real prices. ===== */
var STYLES = [
  /* No "images" here, so every style shows the bandana's own photos (set on the product below).
     To give one colour its own photos later, add:  images: ["rblimages/my-photo.jpeg", ...]  to that style. */
  { id: "night", name: "Night Siege", bg: "#1e1a1b", edge: "#4a4243", ink: "#fb3636", stitch: "#f5f3ef" },
  { id: "red",   name: "Empire Red",  bg: "#fb3636", edge: "#fb3636", ink: "#1e1a1b", stitch: "#f5f3ef" },
  { id: "bone",  name: "Bone Banner", bg: "#f5f3ef", edge: "#f5f3ef", ink: "#1e1a1b", stitch: "#fb3636" }
];
function sizesAt(price) { return ["S", "M", "L", "XL"].map(function (s) { return { id: s, name: s, price: price }; }); }
var COLLECTIONS = {
  genesys: {
    name: "Genesys: The Rebellion", brandLine: "Genesys", people: "Rebel", codeName: "Rebel Code", tagName: "Rebel Tag",
    chapterTitle: "Chapter 01 · The Rebellion",
    accent: "#fb3636",
    intro: "Empire Seige is a lifestyle brand and culture movement for rebels, dreamers and creators. Genesys: The Rebellion is the first collection. Hold on to enter.",
    about: "Genesys: The Rebellion is the first Empire Seige collection. A Collaboration with ALOR G. The bandana and scarf are on sale now. The tank and jorts AVAILABLE SOON.",
    earlyNote: "Rebel Bandana: GH₵100 for EARLY REBELS, GH₵150 when the full collection drops.",
    products: [
      { id: "bandana", kind: "bandana", ch: "Chapter 01",images: ["rblimages/rblbandana.jpeg"], name: "Rebel Bandana", blurb: "The first piece. Personalise it for free.",
        custom: { label: "Name or word on it (free)", max: 14 },
        sizes: [{ id: "big", name: "Big", price: 100 }, { id: "small", name: "Small", price: 100 }], styles: STYLES },
      { id: "scarf", kind: "scarf", ch: "Chapter 01", images: ["rblimages/scarf1.jpeg", "rblimages/scarf2.jpeg"], name: "Rebel Scarf", blurb: "Wear it big or keep it small.",
        sizes: [{ id: "big", name: "Big", price: 150 }, { id: "small", name: "Small", price: 100 }] /* PLACEHOLDER prices */ },
      { id: "tank", kind: "tank", ch: "Chapter 01", images: ["rblimages/TANK1.jpeg", "rblimages/TANK2.jpeg", "rblimages/TANK3.jpeg"], name: "Rebel Tank", blurb: "Reserve now with a GH₵100 deposit. Drops in December.",
        deposit: 100, sizes: sizesAt(300) /* PLACEHOLDER full price */ },
      { id: "jorts", kind: "jorts", ch: "Chapter 01", images: ["rblimages/JORTS.jpeg", "rblimages/JORT.jpeg"], name: "Rebel Jorts", blurb: "Black, with the snake on the leg. Reserve with a GH₵200 deposit.",
        deposit: 200, sizes: sizesAt(500) /* PLACEHOLDER full price */ },
      { id: "tee", kind: "tee", ch: "Chapter 01", images: ["rblimages/RBLTEE3.jpeg", "rblimages/RBLTEEBACK.jpeg", "rblimages/RBLTEE.jpeg", "rblimages/RBLTEE2.jpeg"], name: "Rebel Tee", blurb: "Black with red trim and REBEL on the chest.",
        soon: true, sizes: sizesAt(0) }
    ]
  }
};
var ACTIVE = "genesys";
/* =============================================== */

var REDUCED = false;
try { REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
var C = COLLECTIONS[new URLSearchParams(location.search).get("collection")] || COLLECTIONS[ACTIVE];
var PRODUCTS = C.products;

/* ---- storage helpers (everything lives in this browser until the server is live) ---- */
var LS = { profile: "es_profile", orders: "es_orders", account: "es_account", cur: "es_cur", cart: "es_cart", friend: "es_friend", next: "es_next_code", mine: "es_my_code" };
function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

/* ---- trefoil snake icon, drawn as a curve ---- */
var TRE = (function () {
  var p = [], i, t, n = 180;
  for (i = 0; i <= n; i++) { t = i / n * 2 * Math.PI; p.push((i ? "L" : "M") + (Math.sin(t) + 2 * Math.sin(2 * t)).toFixed(2) + " " + (Math.cos(t) - 2 * Math.cos(2 * t)).toFixed(2)); }
  return p.join("") + "Z";
})();
function setTre(root) { Array.prototype.forEach.call(root.querySelectorAll(".tre"), function (el) { el.setAttribute("d", TRE); }); }
function tre(x, y, k, color, w) { return '<path d="' + TRE + '" transform="translate(' + x + " " + y + ") scale(" + k + ')" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linejoin="round"/>'; }
function glyph(kind, color) {
  var shape = kind === "tri" ? '<polygon points="12,3 22,21 2,21"/>' : kind === "dia" ? '<polygon points="12,2 22,12 12,22 2,12"/>' : '<circle cx="12" cy="12" r="9.5"/>';
  return '<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="' + (color || "#f5f3ef") + '" stroke-width="2.2" stroke-linejoin="round">' + shape + "</svg>";
}

/* ---- product art (used until a photo file exists) ---- */
function blankArt(name) {
  return '<svg viewBox="0 0 240 220" role="img" aria-label="' + name + '"><text x="120" y="112" text-anchor="middle" font-family="Jost, sans-serif" font-weight="800" font-size="11" letter-spacing="3" fill="#a39c99">PHOTO COMING SOON</text></svg>';
}
var SH = "#141011", EDGE = "#4a4243";
var ART = {
  bandana: function (st) {
    return '<svg viewBox="0 0 300 250" role="img" aria-label="Bandana"><polygon points="14,24 286,24 150,238" stroke-width="4" stroke-linejoin="round" fill="' + st.bg + '" stroke="' + st.edge + '"/>' +
      '<polygon points="38,44 262,44 150,206" fill="none" stroke-width="2.5" stroke-dasharray="7 6" stroke="' + st.stitch + '"/>' +
      '<text x="150" y="100" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="40" letter-spacing="4" fill="' + st.ink + '">REBEL</text>' +
      tre(150, 150, 12, st.ink, 0.85) + "</svg>";
  },
  scarf: function () {
    return '<svg viewBox="0 0 300 250" role="img" aria-label="Scarf"><path d="M40 60 L260 60 L260 120 L180 120 L180 220 L120 220 L120 120 L40 120 Z" fill="' + SH + '" stroke="' + EDGE + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<text x="150" y="102" text-anchor="middle" font-family="Anton, Impact, sans-serif" font-size="30" letter-spacing="4" fill="' + C.accent + '">REBEL</text>' + tre(150, 168, 9, C.accent, 0.9) + "</svg>";
  },
  tee: function () {
    return '<svg viewBox="0 0 240 220" role="img" aria-label="Tee"><path d="M82 28 L104 20 Q120 36 136 20 L158 28 L212 62 L192 94 L172 80 L172 196 L68 196 L68 80 L48 94 L28 62 Z" fill="' + SH + '" stroke="' + EDGE + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M104 20 Q120 36 136 20" fill="none" stroke="' + C.accent + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M28 62 L48 94 M212 62 L192 94" stroke="' + C.accent + '" stroke-width="6" stroke-linecap="round"/>' +
      '<text x="120" y="68" text-anchor="middle" font-family="Jost, sans-serif" font-weight="800" font-size="9" letter-spacing="3" fill="' + C.accent + '">REBEL</text></svg>';
  },
  tank: function () {
    return '<svg viewBox="0 0 240 220" role="img" aria-label="Tank"><path d="M86 18 L102 18 Q120 54 138 18 L154 18 L162 84 L172 196 L68 196 L78 84 Z" fill="' + SH + '" stroke="' + EDGE + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M102 18 Q120 54 138 18" fill="none" stroke="' + C.accent + '" stroke-width="6" stroke-linecap="round"/>' +
      '<text x="120" y="96" text-anchor="middle" font-family="Jost, sans-serif" font-weight="800" font-size="9" letter-spacing="3" fill="' + C.accent + '">REBEL</text></svg>';
  },
  jorts: function () {
    return '<svg viewBox="0 0 240 220" role="img" aria-label="Jorts"><path d="M62 34 L178 34 L186 172 L128 172 L120 100 L112 172 L54 172 Z" fill="' + SH + '" stroke="' + EDGE + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M62 52 L178 52" stroke="' + EDGE + '" stroke-width="2"/>' + tre(86, 112, 12, C.accent, 0.9) + "</svg>";
  }
};
var FAILED = {};   // image paths that could not load, so we do not keep retrying them
function imagesFor(p, st) {
  function ok(list) { return (list || []).filter(function (src) { return !FAILED[src]; }); }
  var own = ok((st && st.images) || (st && st.image ? [st.image] : null));
  if (own.length) return own;                       /* this colour has its own working photos */
  return ok(p.images || (p.image ? [p.image] : [])); /* otherwise use the product's photos */
}

/* ---- state ---- */
var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
var S = {
  profile: load(LS.profile, null),
  account: load(LS.account, null) || { points: 0, pending: 0, houseConfirmed: 0, redeemed: {}, referralClaimed: false },
  orders: load(LS.orders, []),
  cart: load(LS.cart, []),
  cur: load(LS.cur, "GHS"),
  friendRaw: load(LS.friend, null),
  friend: null, applied: {}, sel: {}, payOpen: {}, picks: [], qi: 0, tmpProfile: null, house: null, myCode: ""
};
if (!CURRENCY_RATES[S.cur]) S.cur = "GHS";
function houseOf(id) { return HOUSES[id] || null; }
if (S.profile) { S.house = houseOf(S.profile.houseId); S.myCode = S.profile.code; if (!S.house) S.profile = null; }
if (S.friendRaw && houseOf(S.friendRaw.houseId)) S.friend = { code: S.friendRaw.code, house: houseOf(S.friendRaw.houseId) };
PRODUCTS.forEach(function (p) { S.sel[p.id] = { size: p.sizes[0].id, style: p.styles ? p.styles[0].id : null, qty: 1, added: "", slide: 0, custom: "", mode: p.deposit ? "reserve" : "full" }; });
function saveAccount() { save(LS.account, S.account); }
function saveOrders() { save(LS.orders, S.orders); }
function saveCart() { save(LS.cart, S.cart); }

function fmt(ghs) {
  var v = Math.round(ghs * CURRENCY_RATES[S.cur]);
  return (S.cur === "NGN" ? "₦" : "GH₵") + v.toLocaleString("en-US");
}
function prod(id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; }
function sizeOf(p, id) { return p.sizes.filter(function (s) { return s.id === id; })[0] || p.sizes[0]; }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* apply the collection theme */
document.documentElement.style.setProperty("--red", C.accent);
$("colname").textContent = C.name;
$("colhead").textContent = C.name;
$("chkick").textContent = C.chapterTitle;
$("intro").textContent = C.intro;
$("earlynote").textContent = C.earlyNote;
$("about").textContent = C.about;
$("codelab").textContent = "Your " + C.codeName;
$("tagh").textContent = "Your " + C.tagName;
$("storeline").textContent = "Points show as pending until your payment is confirmed. Then they are added to you and your House.";
$("racesub").textContent = "Each House has its own reward. When a House reaches " + GOAL + " points, everyone in it unlocks it.";
$("crewnote").textContent = "Got a friend's " + C.codeName + "? Enter it and choose their House to see what you are together. " + PAIR_PERK;
(function () {
  var steps = [
    ["Buy or reserve a piece", "Buying earns " + POINTS.order + " points per piece. Reserving earns " + POINTS.reserve + "."],
    ["Your points count twice", "They go to you and to your House, once your payment is confirmed."],
    ["Unlock rewards", "Your points unlock rewards below. Your House's total unlocks the House reward at " + GOAL + "."]
  ];
  steps.forEach(function (r) {
    var li = document.createElement("li"), d = document.createElement("div"), b = document.createElement("b"), s = document.createElement("span");
    b.textContent = r[0]; s.textContent = r[1]; d.appendChild(b); d.appendChild(s); li.appendChild(d); $("how").appendChild(li);
  });
})();
Object.keys(HOUSES).forEach(function (k) {
  var o = document.createElement("option"); o.value = k; o.textContent = HOUSES[k].name; $("fhouse").appendChild(o);
});

/* ================= routing ================= */
var current = "s0";
var VIEWS = ["s0", "story", "s2", "events", "event", "track", "s3", "s4", "admin"];
var ROUTES = { "": "s0", home: "s0", store: "s2", story: "story", events: "events", track: "track", checkout: "s3", admin: "admin" };
function goto(h) { if (location.hash === "#" + h) route(); else location.hash = h; }
function route() {
  var h = (location.hash || "").replace(/^#/, ""), v = ROUTES[h] || "s0", ev = null;
  if (h.indexOf("event-") === 0) { ev = EVENTS.filter(function (e) { return "event-" + e.id === h; })[0]; v = ev ? "event" : "events"; }
  if ((v === "s2" || v === "s3") && !S.profile) { v = "s0"; $("hint").textContent = "Hold to enlist first. Then the store opens."; }
  if (v === "s3" && !S.cart.length) v = "s2";
  closeDrawers();
  show(v, ev);
}
function show(v, ev) {
  current = v;
  VIEWS.forEach(function (id) { $(id).hidden = id !== v; });
  $("wrap").classList.toggle("wide", v === "s2");
  Array.prototype.forEach.call($("nav").children, function (a) {
    var on = a.dataset.v === v || (v === "event" && a.dataset.v === "events");
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  if (v === "s0") homeHint();
  if (v === "story") playStory();
  if (v === "s2") { buildStore(); renderSide(); }
  if (v === "events") renderEvents();
  if (v === "event") renderEvent(ev);
  if (v === "track") renderTrack();
  if (v === "s3") renderCheckout();
  if (v === "admin") renderAdmin();
  updateChrome();
  window.scrollTo(0, 0);
}
function homeHint() {
  $("hint").textContent = S.profile ? "Welcome back, " + S.profile.name.split(" ")[0] + ". Hold to go to the store." : "Stubborn people hold on. Press and hold the button.";
  $("hlbl").textContent = "Hold to enlist";
}
window.addEventListener("hashchange", route);

function updateChrome() {
  $("badge").textContent = S.house ? S.house.short : "";
  var n = S.cart.reduce(function (a, l) { return a + l.qty; }, 0);
  $("cartcount").textContent = n;
  $("curbtn").textContent = S.cur === "NGN" ? "₦" : "GH₵";
  $("siegebtn").hidden = current !== "s2";
  $("cartbtn").hidden = !S.profile;
}
$("curbtn").onclick = function () { S.cur = S.cur === "GHS" ? "NGN" : "GHS"; save(LS.cur, S.cur); renderAll(); };
function renderAll() {
  updateChrome();
  if (current === "s2") { buildStore(); renderSide(); }
  if (!$("cart").hidden) renderCart();
  if (current === "s3") renderCheckout();
  if (current === "track") renderTrack();
  if (current === "admin") renderAdmin();
}

/* ================= drawers: bag + Siege Board ================= */
function closeDrawers() {
  $("cart").hidden = true; document.body.classList.remove("siege-open", "locked"); $("scrim").hidden = true;
}
function openCart() {
  if (!S.profile) { goto("home"); return; }
  closeDrawers(); $("cart").hidden = false; $("scrim").hidden = false; document.body.classList.add("locked"); renderCart();
  $("cartclose").focus();
}
function openSiege() { closeDrawers(); document.body.classList.add("siege-open", "locked"); $("scrim").hidden = false; $("siegeclose").focus(); }
$("cartbtn").onclick = openCart; $("cartclose").onclick = closeDrawers;
$("siegebtn").onclick = openSiege; $("siegeclose").onclick = closeDrawers; $("scrim").onclick = closeDrawers;
document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDrawers(); closeLightbox(); } });

/* ================= scramble text effect ================= */
var GLYPHS = "01#$%&@+*<>/";
function scramble(el, from, to, ms, done) {
  if (REDUCED) { el.textContent = to; if (done) done(); return; }
  var n = Math.max(from.length, to.length), start = performance.now(), delays = [], i, maxD = 0;
  for (i = 0; i < n; i++) { delays.push(ms * 0.15 + (i / n) * ms * 0.6 + Math.random() * ms * 0.1); maxD = Math.max(maxD, delays[i]); }
  function frame(now) {
    var t = now - start, out = "", ok = true, f, g;
    for (i = 0; i < n; i++) {
      f = from.charAt(i) || " "; g = to.charAt(i) || "";
      if (f === g || t >= delays[i]) { out += g; continue; }
      ok = false; out += t > ms * 0.08 ? GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length)) : f;
    }
    el.textContent = out;
    if (ok && t >= maxD) { el.textContent = to; if (done) done(); } else requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ================= hold to enlist + "Downloading your stubbornness" ================= */
var HOLD_MS = 1400, holding = false, holdStart = 0, raf = 0, prog = 0, entered = false;
function renderHold(p) {
  $("fill").style.transform = "scaleX(" + p + ")";
  var em = $("emblem");
  em.style.setProperty("--er", Math.round(p * 240) + "deg");
  em.style.setProperty("--es", (1 + p * 0.5).toFixed(3));
  $("hlbl").textContent = p > 0 ? "Downloading your stubbornness " + Math.round(p * 100) + "%" : "Hold to enlist";
}
function tick(now) {
  if (!holding) return;
  prog = Math.min(1, (now - holdStart) / HOLD_MS);
  renderHold(prog);
  if (prog >= 1) { holding = false; finishHold(); return; }
  raf = requestAnimationFrame(tick);
}
function startHold() {
  if (holding || entered) return;
  holding = true; holdStart = performance.now(); prog = 0;
  $("fill").classList.remove("release");
  $("hint").textContent = "";
  raf = requestAnimationFrame(tick);
}
function endHold() {
  if (!holding) return;
  holding = false; cancelAnimationFrame(raf);
  $("fill").classList.add("release");
  prog = 0; renderHold(0);
  $("hint").textContent = "Too soon. Stubborn people hold on.";
}
function finishHold() {
  entered = true;
  try { if (navigator.vibrate) navigator.vibrate(40); } catch (e) {}
  $("hlbl").textContent = "Stubbornness downloaded";
  setTimeout(function () { openDecode(); }, 350);
}
var holdBtn = $("hold");
holdBtn.addEventListener("pointerdown", function (e) { e.preventDefault(); try { holdBtn.setPointerCapture(e.pointerId); } catch (x) {} startHold(); });
["pointerup", "pointercancel", "lostpointercapture"].forEach(function (t) { holdBtn.addEventListener(t, endHold); });
holdBtn.addEventListener("keydown", function (e) { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); startHold(); } });
holdBtn.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") endHold(); });
holdBtn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
$("s0").addEventListener("pointermove", function (e) {
  var em = $("emblem");
  em.style.setProperty("--ex", ((e.clientX / window.innerWidth - 0.5) * 22).toFixed(1) + "px");
  em.style.setProperty("--ey", ((e.clientY / window.innerHeight - 0.5) * 22).toFixed(1) + "px");
});

var decodeRun = 0;
function setInert(on) { $("wrap").inert = !!on; }
function openDecode() {
  var run = ++decodeRun, box = $("dlines"), i = 0;
  box.innerHTML = ""; $("dbar").style.width = "0"; $("dgo").hidden = true; $("dskip").hidden = false;
  $("decode").hidden = false; setInert(true); $("dskip").focus();
  function next() {
    if (run !== decodeRun) return;
    if (i >= DECODE.length) { $("dbar").style.width = "100%"; $("dgo").hidden = false; $("dskip").hidden = true; $("dgo").focus(); return; }
    var d = document.createElement("div"); d.className = "dl" + (i < 4 ? " big" : ""); box.appendChild(d);
    var line = DECODE[i++]; $("dbar").style.width = Math.round(i / DECODE.length * 100) + "%";
    scramble(d, "", line, i <= 4 ? 650 : 1100, function () { setTimeout(next, REDUCED ? 0 : 280); });
  }
  next();
}
function closeDecode() {
  decodeRun++; $("decode").hidden = true; setInert(false);
  entered = false; renderHold(0);
  if (S.profile) goto("store"); else openGate();
}
$("dgo").onclick = closeDecode; $("dskip").onclick = closeDecode;

/* ================= onboarding: name + email, then the quiz, then your House (one popup) ================= */
function openGate() {
  S.tmpProfile = null; S.picks = []; S.qi = 0;
  $("g1").hidden = false; $("g2").hidden = true; $("g3").hidden = true;
  $("gkick").textContent = "Step 1 of 3 · Enlist"; $("gerr").textContent = "";
  $("gate").hidden = false; setInert(true); $("gn").focus();
}
$("gform").addEventListener("submit", function (e) {
  e.preventDefault();
  var name = $("gn").value.trim(), email = $("ge").value.trim(), err = $("gerr");
  if (!name || !email) { err.textContent = "Add your name and email."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = "That email does not look right. Check it and try again."; return; }
  err.textContent = "";
  S.tmpProfile = { name: name, email: email, handle: $("gh").value.trim() };
  $("g1").hidden = true; $("g2").hidden = false; S.qi = 0; S.picks = [];
  renderQ();
});
function counts() { var c = { v: 0, a: 0, g: 0 }; S.picks.forEach(function (k) { if (k) c[k]++; }); return c; }
function leanText() {
  var c = counts(), n = S.picks.filter(Boolean).length; if (!n) return "";
  var max = Math.max(c.v, c.a, c.g), tops = Object.keys(c).filter(function (k) { return c[k] === max; });
  if (tops.length === 1) return "Leaning: " + HOUSES[tops[0]].name;
  return "Torn between " + tops.map(function (k) { return HOUSES[k].short; }).join(" and ");
}
function renderQ() {
  var item = QUIZ[S.qi];
  $("gkick").textContent = "Step 2 of 3 · Find your House · " + (S.qi + 1) + " of " + QUIZ.length;
  $("gdots").innerHTML = QUIZ.map(function (_, i) { return '<i class="' + (i <= S.qi ? "on" : "") + '"></i>'; }).join("");
  var box = $("gquiz"); box.innerHTML = "";
  var p = document.createElement("p"); p.textContent = item.q; box.appendChild(p);
  var o = document.createElement("div"); o.className = "opts";
  shuffle(item.a).forEach(function (ans) {
    var b = document.createElement("button"); b.type = "button"; b.className = "opt";
    b.textContent = ans[0]; b.setAttribute("aria-pressed", String(S.picks[S.qi] === ans[1]));
    b.onclick = function () {
      S.picks[S.qi] = ans[1];
      Array.prototype.forEach.call(o.children, function (c) { c.setAttribute("aria-pressed", "false"); c.disabled = true; });
      b.setAttribute("aria-pressed", "true");
      $("glean").textContent = leanText();
      setTimeout(function () { if (S.qi < QUIZ.length - 1) { S.qi++; renderQ(); } else showResult(); }, 600);
    };
    o.appendChild(b);
  });
  box.appendChild(o);
  $("glean").textContent = leanText();
  $("gback").style.visibility = S.qi > 0 ? "visible" : "hidden";
  var first = o.querySelector(".opt"); if (first) first.focus();
}
$("gback").onclick = function () { if (S.qi > 0) { S.qi--; renderQ(); } };

var CODE_PREFIX = "RBL", CODE_START = 1;   // codes look like RBL-001
function pad3(n) { n = String(n); while (n.length < 3) n = "0" + n; return n; }
function makeCode() {
  var saved = load(LS.mine, ""); if (saved) return saved;
  var n = load(LS.next, CODE_START); if (!(n >= CODE_START)) n = CODE_START;
  save(LS.next, n + 1);
  var code = CODE_PREFIX + "-" + pad3(n); save(LS.mine, code); return code;
}
function parseCode(raw, houseId) {
  var c = String(raw || "").toUpperCase().replace(/[\s_]/g, "");
  if (c.indexOf("-") < 0) c = c.replace(/^([A-Z]+)/, "$1-");
  var m = new RegExp("^" + CODE_PREFIX + "-(\\d{3,6})$").exec(c); if (!m) return null;
  var h = HOUSES[houseId]; if (!h) return null;
  return { code: c, house: h };
}
function showResult() {
  var c = counts(), max = Math.max(c.v, c.a, c.g), tops = Object.keys(c).filter(function (k) { return c[k] === max; });
  var win = tops[0];
  if (tops.length > 1) { for (var i = S.picks.length - 1; i >= 0; i--) if (tops.indexOf(S.picks[i]) > -1) { win = S.picks[i]; break; } }
  var h = HOUSES[win], code = makeCode();
  S.profile = { name: S.tmpProfile.name, email: S.tmpProfile.email, handle: S.tmpProfile.handle, houseId: h.id, code: code, joined: Date.now() };
  save(LS.profile, S.profile); S.house = h; S.myCode = code;
  $("gkick").textContent = "Step 3 of 3 · Your House";
  $("rglyph").innerHTML = glyph(h.glyph, C.accent);
  $("rank").textContent = h.name;
  $("rstrength").textContent = "Strength: " + h.strength;
  $("rankline").textContent = h.line;
  $("rreward").textContent = h.reward;
  $("gcode").textContent = "Your " + C.codeName.toLowerCase() + " is " + code + ". It is saved on this device. Send it to friends and they can pair with you.";
  $("g2").hidden = true; $("g3").hidden = false; $("genter").focus();
  updateChrome();
}
$("genter").onclick = function () { $("gate").hidden = true; setInert(false); entered = false; renderHold(0); goto("store"); };

/* ================= friends, pairing and the code ================= */
function pairing(f) {
  var key = [S.house.id, f.house.id].sort().join(""), cb = COMBOS[key];
  return { name: cb[0], line: cb[1] };
}
function applyFriend(raw, errEl) {
  var txt = String(raw || "").trim();
  if (!txt) { S.friend = null; save(LS.friend, null); errEl.textContent = ""; return true; }
  var hid = $("fhouse").value || (S.friend && S.friend.code === txt.toUpperCase() ? S.friend.house.id : "");
  if (!hid) { errEl.textContent = "Pick your friend's House too."; return false; }
  var f = parseCode(txt, hid);
  if (!f) { errEl.textContent = "That code does not look right. Codes look like " + CODE_PREFIX + "-002."; return false; }
  if (f.code === S.myCode) { errEl.textContent = "That is your own code. Use a friend's."; return false; }
  S.friend = f; save(LS.friend, { code: f.code, houseId: f.house.id }); errEl.textContent = ""; return true;
}
$("checkfriend").onclick = function () {
  var box = $("combo"); box.innerHTML = "";
  if (!S.house) return;
  if (!$("ffriend").value.trim()) { $("ferrcode").textContent = "Enter your friend's code first."; return; }
  if (!applyFriend($("ffriend").value, $("ferrcode"))) return;
  var pr = pairing(S.friend);
  var b = document.createElement("b"); b.textContent = pr.name;
  var s1 = document.createElement("span"); s1.textContent = S.house.short + " + " + S.friend.house.short + ". " + pr.line;
  var s2 = document.createElement("span"); s2.className = "perk";
  s2.textContent = S.account.referralClaimed ? "Duo bonus already used" : "+" + REFERRAL.you + " points on your first order";
  box.appendChild(b); box.appendChild(s1); box.appendChild(s2);
  renderSide(); renderCart();
};
$("ffriend").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); $("checkfriend").click(); } });
$("copycode").onclick = function () {
  var text = "I am " + S.house.name + " at Empire Seige. Strength: " + S.house.strength + ". My " + C.codeName.toLowerCase() + ": " + S.myCode + ". Use it and see what we are together. @empireseige";
  function fb() { $("sharetoast").textContent = text; }
  try { navigator.clipboard.writeText(text).then(function () { $("sharetoast").textContent = "Copied with a share line. Send it to a friend."; }, fb); } catch (e) { fb(); }
};

/* ================= store ================= */
function cardHTML(p) {
  var sel = S.sel[p.id], sz = sizeOf(p, sel.size);
  var st = p.styles ? p.styles.filter(function (x) { return x.id === sel.style; })[0] : null;
  var imgs = imagesFor(p, st), art, small = "";
  if (imgs.length) {
    art = '<div class="track">' + imgs.map(function (src, i) {
      return '<img src="' + esc(src) + '" alt="' + esc(p.name + (st ? ", " + st.name : "") + (imgs.length > 1 ? " (" + (i + 1) + " of " + imgs.length + ")" : "")) + '" loading="lazy" draggable="false">';
    }).join("") + "</div>";
    if (imgs.length > 1) {
      art += '<button type="button" class="sl-btn prev" data-act="prev" aria-label="Previous photo">‹</button>' +
             '<button type="button" class="sl-btn next" data-act="next" aria-label="Next photo">›</button>' +
             '<div class="sl-dots" aria-hidden="true">' + imgs.map(function (_, i) { return '<i class="' + (i === sel.slide ? "on" : "") + '"></i>'; }).join("") + "</div>";
    }
  } else {
    art = p.kind === "bandana" ? ART.bandana(st) : (ART[p.kind] ? ART[p.kind]() : blankArt(p.name));
    small = (p.kind === "bandana" || p.kind === "scarf") && sel.size === "small" ? " small" : "";
  }
  var h = '<div class="art' + (imgs.length ? " photo" : "") + small + '">' + art + "</div>";
  h += '<div class="meta"><span class="kicker">' + esc(p.ch) + '</span><span class="pill' + (p.soon ? "" : " hot") + '">' + (p.soon ? "Coming soon" : p.deposit ? "Reserve or buy" : "Order now") + "</span></div>";
  h += "<h3>" + esc(p.name) + "</h3><p>" + esc(p.blurb) + "</p>";
  if (p.soon) return h;
  var reserve = p.deposit && sel.mode === "reserve";
  var unit = reserve ? p.deposit : sz.price, pts = (reserve ? POINTS.reserve : POINTS.order) * sel.qty;
  h += '<div><div class="lab">Size</div><div class="opts-row">';
  p.sizes.forEach(function (s) { h += '<button type="button" class="chip" data-act="size" data-v="' + esc(s.id) + '" data-k="size-' + esc(s.id) + '" aria-pressed="' + (s.id === sel.size) + '">' + esc(s.name) + "</button>"; });
  h += "</div></div>";
  if (p.styles) {
    h += '<div><div class="lab">Style · ' + esc(st.name) + '</div><div class="opts-row">';
    p.styles.forEach(function (s) { h += '<button type="button" class="chip swatch" data-act="style" data-v="' + esc(s.id) + '" data-k="style-' + esc(s.id) + '" aria-label="' + esc(s.name) + '" title="' + esc(s.name) + '" aria-pressed="' + (s.id === sel.style) + '"><span class="sw" style="background:' + esc(s.bg) + '"></span></button>'; });
    h += "</div></div>";
  }
  if (p.custom) h += '<div class="cust"><div class="lab">' + esc(p.custom.label) + '</div><input type="text" data-act="custom" maxlength="' + p.custom.max + '" value="' + esc(sel.custom) + '" placeholder="Optional" aria-label="' + esc(p.custom.label) + '"></div>';
  if (p.deposit) {
    h += '<div><div class="lab">How do you want it</div><div class="opts-row">' +
      '<button type="button" class="chip" data-act="mode" data-v="reserve" data-k="mode-reserve" aria-pressed="' + (sel.mode === "reserve") + '">Reserve · ' + fmt(p.deposit) + '</button>' +
      '<button type="button" class="chip" data-act="mode" data-v="full" data-k="mode-full" aria-pressed="' + (sel.mode === "full") + '">Pay in full · ' + fmt(sz.price) + "</button></div></div>";
  }
  h += '<div class="buy"><div class="qty"><button type="button" data-act="minus" data-k="minus" aria-label="One fewer">−</button><output aria-live="polite">' + sel.qty + '</output><button type="button" data-act="plus" data-k="plus" aria-label="One more">+</button></div>';
  h += '<span class="price">' + fmt(unit * sel.qty) + "</span></div>";
  if (reserve) h += '<div class="note">Balance ' + fmt((sz.price - p.deposit) * sel.qty) + " later, when it drops.</div>";
  h += '<button type="button" class="btn primary sm" data-act="add" data-k="add">' + (reserve ? "Reserve it" : "Add to bag") + ' · +' + pts + ' pts</button><div class="added" role="status">' + esc(sel.added) + "</div>";
  return h;
}
function buildStore() {
  var g = $("grid"); g.innerHTML = "";
  PRODUCTS.forEach(function (p) {
    var c = document.createElement("div"); c.className = "card"; c.id = "card-" + p.id; c.dataset.pid = p.id;
    c.innerHTML = cardHTML(p); g.appendChild(c);
  });
}
function refreshCard(pid, focusKey) {
  var c = $("card-" + pid); c.innerHTML = cardHTML(prod(pid));
  var tr = c.querySelector(".track"); if (tr && S.sel[pid].slide) tr.scrollLeft = S.sel[pid].slide * tr.clientWidth;
  if (focusKey) { var el = c.querySelector('[data-k="' + focusKey + '"]'); if (el) el.focus(); }
}
$("grid").addEventListener("error", function (e) {
  if (e.target.tagName !== "IMG") return;
  var c = e.target.closest(".card"); if (!c) return;
  FAILED[e.target.getAttribute("src")] = true;
  refreshCard(c.dataset.pid);
}, true);
$("grid").addEventListener("scroll", function (e) {
  var t = e.target; if (!t.classList || !t.classList.contains("track")) return;
  var c = t.closest(".card"), i = Math.round(t.scrollLeft / (t.clientWidth || 1));
  S.sel[c.dataset.pid].slide = i;
  Array.prototype.forEach.call(c.querySelectorAll(".sl-dots i"), function (d, k) { d.className = k === i ? "on" : ""; });
}, true);

/* ---- slideshow: cards with 2+ photos advance by themselves every few seconds ---- */
var SLIDE_MS = 4000;      // time between photos. Change this number to speed up or slow down.
var lastTouch = {};       // pid -> time of the last tap/swipe, so we leave a card alone while someone is using it
$("grid").addEventListener("pointerdown", function (e) { var c = e.target.closest(".card"); if (c) lastTouch[c.dataset.pid] = Date.now(); });
setInterval(function () {
  if (REDUCED || current !== "s2" || document.hidden) return;
  Array.prototype.forEach.call($("grid").querySelectorAll(".card"), function (c) {
    var tr = c.querySelector(".track"); if (!tr || tr.children.length < 2) return;
    if (Date.now() - (lastTouch[c.dataset.pid] || 0) < 8000) return;
    var n = tr.children.length, cur = Math.round(tr.scrollLeft / (tr.clientWidth || 1));
    tr.scrollTo({ left: ((cur + 1) % n) * tr.clientWidth, behavior: "smooth" });
  });
}, SLIDE_MS);
$("grid").addEventListener("input", function (e) {
  if (e.target.dataset && e.target.dataset.act === "custom") S.sel[e.target.closest(".card").dataset.pid].custom = e.target.value;
});
$("grid").addEventListener("click", function (e) {
  var b = e.target.closest("[data-act]"); if (!b || b.tagName === "INPUT") return;
  var c = b.closest(".card"), pid = c.dataset.pid, sel = S.sel[pid], act = b.dataset.act;
  if (act === "prev" || act === "next") {
    var tr = c.querySelector(".track"), n = tr.children.length, to = (sel.slide + (act === "next" ? 1 : -1) + n) % n;
    tr.scrollTo({ left: to * tr.clientWidth, behavior: "smooth" });
    return;
  }
  if (act === "size") { sel.size = b.dataset.v; sel.added = ""; }
  else if (act === "style") { sel.style = b.dataset.v; sel.slide = 0; sel.added = ""; }
  else if (act === "mode") { sel.mode = b.dataset.v; sel.added = ""; }
  else if (act === "minus") { sel.qty = Math.max(1, sel.qty - 1); sel.added = ""; }
  else if (act === "plus") { sel.qty = Math.min(5, sel.qty + 1); sel.added = ""; }
  else if (act === "add") {
    addToCart(pid);
    sel.added = "Added to your bag.";
  }
  refreshCard(pid, b.dataset.k);
});
function addToCart(pid) {
  var sel = S.sel[pid], p = prod(pid);
  var l = { pid: pid, size: sel.size, style: sel.style, qty: sel.qty, mode: p.deposit ? sel.mode : "full", custom: p.custom ? sel.custom.trim() : "" };
  var found = S.cart.filter(function (x) { return x.pid === l.pid && x.size === l.size && x.style === l.style && x.mode === l.mode && x.custom === l.custom; })[0];
  if (found) found.qty = Math.min(9, found.qty + l.qty); else S.cart.push(l);
  cartChanged();
  var cb = $("cartbtn"); cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
}
function cartChanged() { saveCart(); updateChrome(); if (current === "s2") renderSide(); if (!$("cart").hidden) renderCart(); }

/* ================= points, rewards, totals ================= */
function lineCalc(l) {
  var p = prod(l.pid), sz = sizeOf(p, l.size), full = sz.price * l.qty, reserve = l.mode === "reserve" && p.deposit;
  var due = reserve ? p.deposit * l.qty : full;
  return { full: full, due: due, balance: full - due, pts: (reserve ? POINTS.reserve : POINTS.order) * l.qty, reserve: !!reserve };
}
function rewardState(r) { if (S.account.redeemed[r.id]) return "redeemed"; return S.account.points >= r.pts ? "available" : "locked"; }
function appliedRewards() { return REWARDS.filter(function (r) { return S.applied[r.id] && rewardState(r) === "available"; }); }
function totals() {
  var t = { subtotal: 0, balance: 0, pts: 0, count: 0 };
  S.cart.forEach(function (l) { var c = lineCalc(l); t.subtotal += c.due; t.balance += c.balance; t.pts += c.pts; t.count += l.qty; });
  var disc = 0, deliv = t.count ? DELIVERY_FEE : 0, ap = appliedRewards();
  ap.forEach(function (r) { if (r.kind === "discount") disc = Math.min(r.value, t.subtotal); if (r.kind === "delivery") deliv = 0; });
  t.discount = disc; t.delivery = deliv; t.due = Math.max(0, t.subtotal - disc) + deliv;
  t.referral = (S.friend && !S.account.referralClaimed && t.count) ? REFERRAL.you : 0;
  t.earn = t.pts + t.referral;
  return t;
}
function cartPts() { return S.cart.reduce(function (a, l) { return a + lineCalc(l).pts; }, 0); }

function renderSide() {
  if (!S.house) return;
  var h = S.house;
  $("housetop").innerHTML = '<div class="hh">' + glyph(h.glyph, C.accent) + '<div><div class="hn"></div><div class="note hs"></div></div></div>';
  $("housetop").querySelector(".hn").textContent = h.name;
  $("housetop").querySelector(".hs").textContent = "Strength: " + h.strength + " · " + S.profile.name;
  $("housewhat").textContent = h.line + " Every point you earn also counts for " + h.name + ".";
  $("mycode").textContent = S.myCode;
  if (S.friend && !$("ffriend").value) { $("ffriend").value = S.friend.code; $("fhouse").value = S.friend.house.id; }
  renderBoard(); renderLadder();
  $("nightchips").innerHTML = EVENTS.map(function (e) { return '<a class="chiplink" href="#event-' + esc(e.id) + '">' + esc(e.title) + "</a>"; }).join("");
}
function renderBoard() {
  if (!S.house) return;
  var mine = cartPts(), box = $("board"); box.innerHTML = "";
  ["v", "a", "g"].forEach(function (k) {
    var h = HOUSES[k], isMine = S.house.id === k, total = SCORE[k] + (isMine ? S.account.houseConfirmed + mine : 0);
    var pct = Math.min(100, Math.round(total / GOAL * 100));
    var d = document.createElement("div"); d.className = "house" + (isMine ? " mine" : "");
    d.innerHTML = '<div class="hh">' + glyph(h.glyph, C.accent) + "<b></b>" + (isMine ? '<span class="pill hot">Your House</span>' : "") + (total >= GOAL ? '<span class="pill hot">Reward unlocked</span>' : "") + '</div><p class="hl"></p>' +
      '<p class="unlock"><em>House reward</em><span></span></p>' +
      '<div class="prog" role="img"><i style="width:0"></i></div><div class="pts"><span class="a"></span><span class="b"></span></div>';
    d.querySelector("b").textContent = h.name;
    d.querySelector(".hl").textContent = h.line;
    d.querySelector(".unlock span").textContent = h.reward;
    d.querySelector(".prog").setAttribute("aria-label", h.name + " " + pct + " percent of the way");
    d.querySelector(".a").textContent = total + " of " + GOAL + " points";
    d.querySelector(".b").textContent = isMine && mine ? "+" + mine + " in your bag" : "";
    box.appendChild(d);
    var fill = d.querySelector(".prog i"); setTimeout(function () { fill.style.width = pct + "%"; }, 30);
  });
}
function renderLadder() {
  var pts = S.account.points, top = REWARDS[REWARDS.length - 1].pts, box = $("ladder"); box.innerHTML = "";
  var big = document.createElement("div"); big.className = "big"; big.textContent = pts + (pts === 1 ? " point" : " points"); box.appendChild(big);
  var sub = document.createElement("div"); sub.className = "note";
  var pend = S.account.pending + cartPts();
  var next = REWARDS.filter(function (r) { return pts < r.pts; })[0];
  sub.textContent = next ? (next.pts - pts) + " more points to unlock: " + next.name + "." : "Every reward is unlocked.";
  box.appendChild(sub);
  if (pend) {
    var pn = document.createElement("div"); pn.className = "note pend";
    pn.textContent = "+" + pend + " points on the way, from your bag and from orders waiting for payment confirmation.";
    box.appendChild(pn);
  }
  var bar = document.createElement("div"); bar.className = "prog"; bar.setAttribute("role", "img"); bar.setAttribute("aria-label", pts + " of " + top + " points");
  var i = document.createElement("i"); i.style.width = Math.min(100, Math.round(pts / top * 100)) + "%"; bar.appendChild(i); box.appendChild(bar);
  var ul = document.createElement("ul"); ul.className = "perks";
  REWARDS.forEach(function (r) {
    var st = rewardState(r), li = document.createElement("li"); if (st !== "locked") li.className = "got";
    var a = document.createElement("span"); a.textContent = r.name + (st === "redeemed" ? " (used)" : "");
    var b = document.createElement("span"); b.className = "p"; b.textContent = r.pts + " pts";
    li.appendChild(a); li.appendChild(b); ul.appendChild(li);
  });
  box.appendChild(ul);
  var hint = document.createElement("p"); hint.className = "note"; hint.textContent = "Each reward can be used once. Unlocked rewards show up in your bag: tap Apply there to use one."; box.appendChild(hint);
}

/* ================= bag ================= */
function lineLabel(l) {
  var p = prod(l.pid), sz = sizeOf(p, l.size), st = p.styles ? p.styles.filter(function (x) { return x.id === l.style; })[0] : null;
  return p.name + ", " + sz.name + (st ? ", " + st.name : "") + (l.custom ? ', "' + l.custom + '"' : "") + " x" + l.qty + (l.mode === "reserve" ? " (reservation)" : "");
}
function renderCart() {
  var body = $("cartbody"), foot = $("cartfoot"); body.innerHTML = ""; foot.innerHTML = "";
  if (!S.cart.length) {
    var e = document.createElement("p"); e.className = "note"; e.textContent = "Your bag is empty. Add a piece from the store.";
    body.appendChild(e);
    var go = document.createElement("a"); go.className = "btn primary sm"; go.href = "#store"; go.textContent = "Go to the store"; go.onclick = closeDrawers; foot.appendChild(go);
    return;
  }
  S.cart.forEach(function (l, i) {
    var p = prod(l.pid), c = lineCalc(l), row = document.createElement("div"); row.className = "cl"; row.dataset.i = i;
    var h = document.createElement("div"); h.className = "cl-h";
    var t = document.createElement("b"); t.textContent = p.name; h.appendChild(t);
    var x = document.createElement("button"); x.type = "button"; x.className = "x"; x.dataset.act = "remove"; x.textContent = "×"; x.setAttribute("aria-label", "Remove " + p.name); h.appendChild(x);
    row.appendChild(h);
    var ctl = document.createElement("div"); ctl.className = "cl-c";
    var ss = document.createElement("select"); ss.dataset.act = "size"; ss.setAttribute("aria-label", "Size");
    p.sizes.forEach(function (s) { var o = document.createElement("option"); o.value = s.id; o.textContent = s.name; if (s.id === l.size) o.selected = true; ss.appendChild(o); });
    ctl.appendChild(ss);
    if (p.styles) {
      var st = document.createElement("select"); st.dataset.act = "style"; st.setAttribute("aria-label", "Style");
      p.styles.forEach(function (s) { var o = document.createElement("option"); o.value = s.id; o.textContent = s.name; if (s.id === l.style) o.selected = true; st.appendChild(o); });
      ctl.appendChild(st);
    }
    if (p.deposit) {
      var ms = document.createElement("select"); ms.dataset.act = "mode"; ms.setAttribute("aria-label", "Reserve or pay in full");
      [["reserve", "Reserve"], ["full", "Pay in full"]].forEach(function (m) { var o = document.createElement("option"); o.value = m[0]; o.textContent = m[1]; if (m[0] === l.mode) o.selected = true; ms.appendChild(o); });
      ctl.appendChild(ms);
    }
    row.appendChild(ctl);
    if (p.custom) {
      var ci = document.createElement("input"); ci.type = "text"; ci.dataset.act = "custom"; ci.maxLength = p.custom.max; ci.value = l.custom; ci.placeholder = p.custom.label; ci.setAttribute("aria-label", p.custom.label); row.appendChild(ci);
    }
    var bt = document.createElement("div"); bt.className = "cl-b";
    var q = document.createElement("div"); q.className = "qty";
    var mn = document.createElement("button"); mn.type = "button"; mn.dataset.act = "minus"; mn.textContent = "−"; mn.setAttribute("aria-label", "One fewer");
    var qo = document.createElement("output"); qo.textContent = l.qty;
    var pl = document.createElement("button"); pl.type = "button"; pl.dataset.act = "plus"; pl.textContent = "+"; pl.setAttribute("aria-label", "One more");
    q.appendChild(mn); q.appendChild(qo); q.appendChild(pl); bt.appendChild(q);
    var pr = document.createElement("span"); pr.className = "price"; pr.textContent = fmt(c.due); bt.appendChild(pr);
    row.appendChild(bt);
    if (c.reserve) { var nb = document.createElement("div"); nb.className = "note"; nb.textContent = "Deposit now. Balance " + fmt(c.balance) + " later."; row.appendChild(nb); }
    body.appendChild(row);
  });
  /* rewards */
  var rb = document.createElement("div"); rb.className = "rw";
  var rh = document.createElement("div"); rh.className = "kicker"; rh.textContent = "Your rewards · " + S.account.points + " points"; rb.appendChild(rh);
  REWARDS.forEach(function (r) {
    var st = rewardState(r), on = !!S.applied[r.id] && st === "available";
    var row = document.createElement("div"); row.className = "rw-row";
    var nm = document.createElement("span"); nm.textContent = r.name;
    var act;
    if (st === "available") { act = document.createElement("button"); act.type = "button"; act.className = "btn sm" + (on ? " primary" : ""); act.dataset.rw = r.id; act.textContent = on ? "Applied" : "Apply"; }
    else { act = document.createElement("span"); act.className = "pill"; act.textContent = st === "redeemed" ? "Used" : "Needs " + r.pts + " pts"; }
    row.appendChild(nm); row.appendChild(act); rb.appendChild(row);
  });
  body.appendChild(rb);
  /* totals */
  var t = totals(), sum = document.createElement("div"); sum.className = "sum";
  function addRow(k, v, cls) { var r = document.createElement("div"); r.className = "sr" + (cls ? " " + cls : ""); var a = document.createElement("span"); a.textContent = k; var b = document.createElement("span"); b.textContent = v; r.appendChild(a); r.appendChild(b); sum.appendChild(r); }
  addRow("Subtotal", fmt(t.subtotal));
  if (t.discount) addRow("Reward discount", "−" + fmt(t.discount));
  addRow("Delivery", t.delivery ? fmt(t.delivery) : "Free");
  addRow("Due now", fmt(t.due), "tot");
  if (t.balance) addRow("Balance due later", fmt(t.balance));
  addRow("Points from this order", "+" + t.earn);
  foot.appendChild(sum);
  var co = document.createElement("button"); co.type = "button"; co.className = "btn primary"; co.id = "cartgo"; co.textContent = "Checkout"; co.onclick = function () { closeDrawers(); goto("checkout"); };
  foot.appendChild(co);
}
$("cartbody").addEventListener("click", function (e) {
  var rw = e.target.closest("[data-rw]");
  if (rw) { var id = rw.dataset.rw; S.applied[id] = !S.applied[id]; renderCart(); return; }
  var b = e.target.closest("[data-act]"); if (!b) return;
  var row = b.closest(".cl"); if (!row) return;
  var i = +row.dataset.i, l = S.cart[i], act = b.dataset.act;
  if (act === "remove") S.cart.splice(i, 1);
  else if (act === "minus") { l.qty = Math.max(1, l.qty - 1); }
  else if (act === "plus") { l.qty = Math.min(9, l.qty + 1); }
  else return;
  mergeLines(); cartChanged();
});
$("cartbody").addEventListener("change", function (e) {
  var t = e.target, row = t.closest(".cl"); if (!row || !t.dataset.act) return;
  var l = S.cart[+row.dataset.i], act = t.dataset.act;
  if (act === "size") l.size = t.value; else if (act === "style") l.style = t.value; else if (act === "mode") l.mode = t.value; else if (act === "custom") l.custom = t.value.trim(); else return;
  mergeLines(); cartChanged();
});
function mergeLines() {
  var out = [];
  S.cart.forEach(function (l) {
    var f = out.filter(function (x) { return x.pid === l.pid && x.size === l.size && x.style === l.style && x.mode === l.mode && x.custom === l.custom; })[0];
    if (f) f.qty = Math.min(9, f.qty + l.qty); else out.push(l);
  });
  S.cart = out;
}

/* ================= checkout ================= */
function renderCheckout() {
  var box = $("lines"); box.innerHTML = "";
  S.cart.forEach(function (l, i) {
    var c = lineCalc(l), row = document.createElement("div"); row.className = "line";
    var s = document.createElement("span"); s.textContent = lineLabel(l);
    var sm = document.createElement("small"); sm.textContent = c.reserve ? "Deposit " + fmt(c.due) + ", balance " + fmt(c.balance) + " later" : fmt(c.due); s.appendChild(sm);
    var x = document.createElement("button"); x.type = "button"; x.className = "x"; x.textContent = "×"; x.setAttribute("aria-label", "Remove " + lineLabel(l));
    x.onclick = function () { S.cart.splice(i, 1); cartChanged(); if (!S.cart.length) goto("store"); else renderCheckout(); };
    row.appendChild(s); row.appendChild(x); box.appendChild(row);
  });
  var t = totals(), sb = $("sumbox"); sb.innerHTML = "";
  function addRow(k, v, cls) { var r = document.createElement("div"); r.className = "sr" + (cls ? " " + cls : ""); var a = document.createElement("span"); a.textContent = k; var b = document.createElement("span"); b.textContent = v; r.appendChild(a); r.appendChild(b); sb.appendChild(r); }
  addRow("Subtotal", fmt(t.subtotal));
  appliedRewards().forEach(function (r) { if (r.kind === "discount") addRow(r.name, "−" + fmt(t.discount)); else if (r.kind === "delivery") addRow(r.name, "Applied"); else addRow(r.name, "Added to your order"); });
  addRow("Delivery", t.delivery ? fmt(t.delivery) : "Free");
  addRow("Due now", fmt(t.due), "tot");
  if (t.balance) addRow("Balance due later", fmt(t.balance));
  addRow("Points from this order", "+" + t.earn + (t.referral ? " (includes " + t.referral + " duo bonus)" : ""));
  $("reservenote").textContent = t.balance ? "Reservations are not completed purchases. Your pieces are held with the deposit and the order completes when the balance is paid." : "";
  var pb = $("paybox"); pb.innerHTML = "";
  var k = document.createElement("div"); k.className = "kicker"; k.textContent = "Payment"; pb.appendChild(k);
  var p = document.createElement("p"); p.className = "note"; p.style.margin = "0";
  if (PAYSTACK_PUBLIC_KEY) p.textContent = "You pay " + fmt(t.due) + " now by card or mobile money through Paystack.";
  else if (MOMO.number) p.textContent = "Card payments are not connected yet. Pay " + fmt(t.due) + " by " + (MOMO.network || "mobile money") + " to " + MOMO.number + (MOMO.name ? " (" + MOMO.name + ")" : "") + " and use your order reference. We confirm it from there.";
  else p.textContent = "Card payments are not connected yet. Place the order and we reply with payment details for " + fmt(t.due) + ".";
  pb.appendChild(p);
  $("submitbtn").textContent = PAYSTACK_PUBLIC_KEY ? "Pay " + fmt(t.due) + " now" : "Place order";
  if (S.profile && !$("cw").value) { /* nothing to prefill beyond country */ }
}
$("b3").onclick = function () { goto("store"); };

function makeRef() {
  var A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", r;
  do { r = "ES-"; for (var i = 0; i < 6; i++) r += A.charAt(Math.floor(Math.random() * A.length)); } while (S.orders.some(function (o) { return o.ref === r; }));
  return r;
}
function payWithPaystack(amountGhs, ref, cb) {
  function open() {
    try {
      var cur = S.cur, amount = Math.round(amountGhs * CURRENCY_RATES[cur] * 100);
      var handler = window.PaystackPop.setup({ key: PAYSTACK_PUBLIC_KEY, email: S.profile.email, amount: amount, currency: cur, ref: ref,
        callback: function (r) { cb(true, r); }, onClose: function () { cb(false); } });
      handler.openIframe();
    } catch (e) { cb(false, null, "Could not open the payment window. Check your Paystack key."); }
  }
  if (window.PaystackPop) return open();
  var s = document.createElement("script"); s.src = "https://js.paystack.co/v1/inline.js"; s.onload = open;
  s.onerror = function () { cb(false, null, "Could not load Paystack. Check your connection."); };
  document.head.appendChild(s);
}
$("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var err = $("cerr"), wa = $("cw").value.trim(), addr = $("ca").value.trim(), city = $("cc").value.trim(), country = $("cco").value.trim();
  if (!S.cart.length) { goto("store"); return; }
  if (!wa || !addr || !city || !country) { err.textContent = "Add your WhatsApp number, country, address and city."; return; }
  err.textContent = "";
  var ref = makeRef(), ship = { wa: wa, address: addr, city: city, country: country }, t = totals();
  function finish(payRef) { renderConfirm(placeOrder(ref, ship, payRef, $("fnights").checked)); show("s4"); }
  if (PAYSTACK_PUBLIC_KEY) {
    $("submitbtn").disabled = true;
    payWithPaystack(t.due, ref, function (ok, r, msg) {
      $("submitbtn").disabled = false;
      if (ok) finish((r && r.reference) || ref); else err.textContent = msg || "Payment was not completed. Your bag is still saved.";
    });
  } else finish(null);
});
function placeOrder(ref, ship, payRef, nights) {
  var t = totals(), ap = appliedRewards();
  var o = { ref: ref, at: Date.now(), cur: S.cur, rate: CURRENCY_RATES[S.cur],
    items: S.cart.map(function (l) { var c = lineCalc(l); return { label: lineLabel(l), pid: l.pid, qty: l.qty, mode: l.mode, due: c.due, balance: c.balance }; }),
    customer: { name: S.profile.name, email: S.profile.email, handle: S.profile.handle, wa: ship.wa, address: ship.address, city: ship.city, country: ship.country },
    houseId: S.house.id, code: S.myCode, friend: S.friend ? S.friend.code : "", nights: !!nights,
    rewards: ap.map(function (r) { return r.id; }),
    subtotal: t.subtotal, discount: t.discount, delivery: t.delivery, due: t.due, balance: t.balance,
    earn: t.earn, housePts: t.pts, status: 0, pointsConfirmed: false, payRef: payRef || "", balancePaid: false, balanceReported: false };
  if (ap.some(function (r) { return r.kind === "ticket"; })) o.ticket = "TKT-" + ref.slice(3);
  ap.forEach(function (r) { S.account.redeemed[r.id] = ref; });
  if (t.referral) S.account.referralClaimed = true;
  S.account.pending += t.earn; saveAccount();
  S.orders.unshift(o); saveOrders();
  S.cart = []; S.applied = {}; saveCart(); updateChrome();
  return o;
}
function orderText(o) {
  var cur = o.cur === "NGN" ? "₦" : "GH₵";
  function m(n) { return cur + Math.round(n * o.rate).toLocaleString("en-US"); }
  var h = houseOf(o.houseId), c = o.customer, f = o.friend ? S.friend : null;
  var t = ["EMPIRE SEIGE · " + C.name.toUpperCase(), "Order reference: " + o.ref, "",
    "Name: " + c.name, "Email: " + c.email, "Handle: " + (c.handle || "none"), "WhatsApp: " + c.wa,
    "Delivery: " + c.address + ", " + c.city + ", " + c.country,
    "House: " + h.name, C.codeName + ": " + o.code,
    "Friend's code: " + (o.friend || "none"),
    "Next night updates: " + (o.nights ? "yes" : "no"), "", "ITEMS"];
  o.items.forEach(function (i) { t.push("- " + i.label + " = " + m(i.due) + (i.balance ? " now, balance " + m(i.balance) + " later" : "")); });
  t.push("", "Subtotal: " + m(o.subtotal));
  if (o.discount) t.push("Reward discount: -" + m(o.discount));
  t.push("Delivery: " + (o.delivery ? m(o.delivery) : "free"), "DUE NOW: " + m(o.due));
  if (o.balance) t.push("Balance later: " + m(o.balance));
  if (o.rewards.length) t.push("Rewards used: " + o.rewards.join(", "));
  if (o.ticket) t.push("Event ticket: " + o.ticket);
  t.push("Points from this order: " + o.earn, "Currency: " + o.cur);
  if (o.payRef) t.push("Paystack reference: " + o.payRef + " (payment reported, not yet verified)");
  return t.join("\n");
}
function renderConfirm(o) {
  var h = houseOf(o.houseId), c = o.customer, f = o.friend ? S.friend : null, pr = f && S.house ? pairing(f) : null;
  $("oref").textContent = o.ref;
  $("ostatus").textContent = o.payRef ? "Payment reported. We confirm it shortly and your status moves to Payment confirmed." : "Order received. Send the message below so we can confirm it and reply with payment details.";
  $("dBrand").textContent = "Empire Seige · " + C.brandLine;
  $("dName").textContent = c.name;
  $("dHandle").textContent = c.handle || C.people;
  $("dHouse").textContent = h.name;
  $("dCode").textContent = C.codeName + " " + o.code;
  $("dDuo").textContent = pr ? "Duo: " + pr.name : "Duo: find a friend";
  $("dPts").textContent = "+" + o.earn + " points pending";
  $("sendlede").textContent = o.payRef ? "Screenshot your tag, post it, and tag @empireseige. You can also send the message below so we can match your payment." : "Your order is not placed until you send it. Send the message below to confirm, and we reply with payment details. Screenshot your tag, post it, and tag @empireseige.";
  var text = orderText(o); $("out").value = text;
  if (WHATSAPP) { $("wa").hidden = false; $("wa").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); }
  $("toast").textContent = "";
  $("cw").value = ""; $("ca").value = ""; $("cc").value = ""; $("fnights").checked = false;
}
$("copy").onclick = function () {
  var ta = $("out");
  function fallback() { ta.focus(); ta.select(); $("toast").textContent = "Press and hold to copy the selected text."; }
  try { navigator.clipboard.writeText(ta.value).then(function () { $("toast").textContent = "Copied. Send it to confirm."; }, fallback); }
  catch (err) { fallback(); }
};

/* ================= orders + tracking ================= */
function fmtDate(ts) { try { return new Date(ts).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return ""; } }
function omoney(o, n) { return (o.cur === "NGN" ? "₦" : "GH₵") + Math.round(n * o.rate).toLocaleString("en-US"); }
function orderCard(o) {
  var el = document.createElement("article"); el.className = "ordercard";
  var reserved = o.balance > 0 && !o.balancePaid;
  var head = document.createElement("div"); head.className = "oc-h";
  var r = document.createElement("b"); r.textContent = o.ref; head.appendChild(r);
  var d = document.createElement("span"); d.className = "note"; d.textContent = fmtDate(o.at); head.appendChild(d);
  var bd = document.createElement("span"); bd.className = "pill" + (reserved ? "" : " hot"); bd.textContent = reserved ? "Reservation · balance due" : STATUSES[o.status]; head.appendChild(bd);
  el.appendChild(head);
  var tl = document.createElement("ol"); tl.className = "tl";
  STATUSES.forEach(function (s, i) { var li = document.createElement("li"); li.textContent = s; li.className = i < o.status ? "done" : i === o.status ? "cur" : ""; tl.appendChild(li); });
  el.appendChild(tl);
  var ul = document.createElement("ul"); ul.className = "oc-items";
  o.items.forEach(function (i) { var li = document.createElement("li"); li.textContent = i.label; ul.appendChild(li); });
  el.appendChild(ul);
  var tot = document.createElement("p"); tot.className = "note";
  tot.textContent = "Paid now: " + omoney(o, o.due) + (o.rewards.length ? " · rewards used: " + o.rewards.join(", ") : "") + (o.ticket ? " · event ticket " + o.ticket : "") + " · +" + o.earn + " points " + (o.pointsConfirmed ? "confirmed" : "pending");
  el.appendChild(tot);
  if (o.balance > 0) {
    var bb = document.createElement("div"); bb.className = "balbox";
    var tx = document.createElement("p"); tx.className = "note"; tx.style.margin = "0";
    if (o.balancePaid) tx.textContent = "Balance of " + omoney(o, o.balance) + " settled. This order is now a completed purchase.";
    else if (o.balanceReported) tx.textContent = "Balance payment of " + omoney(o, o.balance) + " reported. We confirm it once it is received.";
    else tx.textContent = "Outstanding balance: " + omoney(o, o.balance) + ". Your reservation completes when it is paid.";
    bb.appendChild(tx);
    if (!o.balancePaid && !o.balanceReported) {
      var pay = document.createElement("button"); pay.type = "button"; pay.className = "btn sm primary"; pay.dataset.pay = o.ref; pay.textContent = "Pay balance"; bb.appendChild(pay);
      if (S.payOpen[o.ref]) {
        var nt = document.createElement("p"); nt.className = "note";
        nt.textContent = MOMO.number ? "Send " + omoney(o, o.balance) + " by " + (MOMO.network || "mobile money") + " to " + MOMO.number + (MOMO.name ? " (" + MOMO.name + ")" : "") + " with reference " + o.ref + ", then tap I have paid." : "Card payments are not connected yet. We will message you payment details for " + o.ref + ". Tap I have paid after you pay.";
        bb.appendChild(nt);
        var ok = document.createElement("button"); ok.type = "button"; ok.className = "btn sm"; ok.dataset.paid = o.ref; ok.textContent = "I have paid"; bb.appendChild(ok);
      }
    }
    el.appendChild(bb);
  }
  return el;
}
function renderTrack() {
  var box = $("orderlist"); box.innerHTML = "";
  if (!S.orders.length) { var p = document.createElement("p"); p.className = "note"; p.textContent = "No orders on this device yet."; box.appendChild(p); }
  S.orders.forEach(function (o) { box.appendChild(orderCard(o)); });
}
$("trackform").addEventListener("submit", function (e) {
  e.preventDefault();
  var ref = $("trackref").value.trim().toUpperCase().replace(/\s/g, ""), out = $("trackone"); out.innerHTML = ""; $("trackerr").textContent = "";
  if (!ref) { $("trackerr").textContent = "Enter your order reference, for example ES-ABC123."; return; }
  var o = S.orders.filter(function (x) { return x.ref === ref; })[0];
  if (!o) { $("trackerr").textContent = "No order " + ref + " on this device. Orders placed on another device show up once the server is live."; return; }
  out.appendChild(orderCard(o));
});
document.addEventListener("click", function (e) {
  var pay = e.target.closest("[data-pay]"), paid = e.target.closest("[data-paid]");
  if (pay) {
    var o = S.orders.filter(function (x) { return x.ref === pay.dataset.pay; })[0]; if (!o) return;
    if (PAYSTACK_PUBLIC_KEY) {
      payWithPaystack(o.balance, o.ref + "-B", function (ok, r, msg) {
        if (ok) { o.balanceReported = true; saveOrders(); refreshTrack(); } else if (msg) { $("trackerr").textContent = msg; }
      });
    } else { S.payOpen[o.ref] = true; refreshTrack(); }
  }
  if (paid) { var o2 = S.orders.filter(function (x) { return x.ref === paid.dataset.paid; })[0]; if (o2) { o2.balanceReported = true; saveOrders(); refreshTrack(); } }
});
function refreshTrack() {
  renderTrack();
  var ref = $("trackref").value.trim().toUpperCase(), out = $("trackone");
  if (out.children.length && ref) { var o = S.orders.filter(function (x) { return x.ref === ref; })[0]; out.innerHTML = ""; if (o) out.appendChild(orderCard(o)); }
  if (current === "admin") renderAdmin();
}

/* ================= preview admin (this browser only) ================= */
function confirmPoints(o) {
  if (o.pointsConfirmed) return;
  o.pointsConfirmed = true; S.account.points += o.earn; S.account.pending = Math.max(0, S.account.pending - o.earn); S.account.houseConfirmed += o.housePts; saveAccount();
}
function renderAdmin() {
  var box = $("adminlist"); box.innerHTML = "";
  if (!S.orders.length) { var p = document.createElement("p"); p.className = "note"; p.textContent = "No test orders yet. Place one in the store."; box.appendChild(p); return; }
  S.orders.forEach(function (o) {
    var el = orderCard(o), bar = document.createElement("div"); bar.className = "row";
    var next = document.createElement("button"); next.type = "button"; next.className = "btn sm primary"; next.dataset.adv = o.ref;
    next.textContent = o.status < 5 ? "Move to: " + STATUSES[o.status + 1] : "Delivered"; next.disabled = o.status >= 5; bar.appendChild(next);
    if (o.balance > 0 && !o.balancePaid) { var cb = document.createElement("button"); cb.type = "button"; cb.className = "btn sm"; cb.dataset.bal = o.ref; cb.textContent = "Confirm balance received"; bar.appendChild(cb); }
    el.appendChild(bar); box.appendChild(el);
  });
}
$("adminlist").addEventListener("click", function (e) {
  var a = e.target.closest("[data-adv]"), b = e.target.closest("[data-bal]");
  if (a) { var o = S.orders.filter(function (x) { return x.ref === a.dataset.adv; })[0]; if (o && o.status < 5) { o.status++; if (o.status >= 1) confirmPoints(o); saveOrders(); renderAdmin(); } }
  if (b) { var o2 = S.orders.filter(function (x) { return x.ref === b.dataset.bal; })[0]; if (o2) { o2.balancePaid = true; saveOrders(); renderAdmin(); } }
});
var resetArmed = false;
$("adminreset").onclick = function () {
  if (!resetArmed) { resetArmed = true; this.textContent = "Tap again to erase all test data"; return; }
  [LS.orders, LS.account, LS.cart, LS.friend, LS.profile, LS.mine, LS.next].forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
  location.hash = ""; location.reload();
};

/* ================= Our Story ================= */
var storyRun = 0;
function playStory() {
  var run = ++storyRun, m = $("morph"), box = $("storycopy"); box.innerHTML = "";
  m.textContent = STORY.from; $("morphsub").textContent = "Where it began"; $("morphsub").classList.remove("in");
  var paras = STORY.paras.map(function (txt, i) { var p = document.createElement("p"); p.textContent = txt; if (i === STORY.paras.length - 1) p.className = "last"; if (!REDUCED) p.classList.add("armed"); box.appendChild(p); return p; });
  var em = document.querySelector(".cine-emblem path"); if (em) { em.classList.remove("go"); void em.getBoundingClientRect(); em.classList.add("go"); }
  function reveal(i) { if (run !== storyRun || i >= paras.length) return; paras[i].classList.add("in"); setTimeout(function () { reveal(i + 1); }, REDUCED ? 0 : 1300); }
  setTimeout(function () {
    if (run !== storyRun) return;
    scramble(m, STORY.from, STORY.to, 1700, function () { if (run !== storyRun) return; $("morphsub").textContent = "Where it is going"; $("morphsub").classList.add("in"); reveal(0); });
  }, REDUCED ? 0 : 1100);
}
$("replay").onclick = playStory;

/* ================= The Empire Experience ================= */
function evCover(ev) {
  var d = document.createElement("div"); d.className = "evcover";
  if (ev.photos.length) { var im = document.createElement("img"); im.src = ev.photos[0]; im.alt = ev.title; im.loading = "lazy"; im.onerror = function () { im.remove(); d.classList.add("tile"); }; d.appendChild(im); }
  else d.classList.add("tile");
  var t = document.createElement("span"); t.className = "evt"; t.textContent = ev.title; d.appendChild(t);
  return d;
}
function renderEvents() {
  var g = $("evgrid"); g.innerHTML = "";
  EVENTS.forEach(function (ev) {
    var a = document.createElement("a"); a.className = "evcard"; a.href = "#event-" + ev.id;
    a.appendChild(evCover(ev));
    var m = document.createElement("div"); m.className = "evmeta";
    var n = document.createElement("span"); n.className = "kicker"; n.textContent = (ev.date || "Open the night") + (ev.photos.length ? " · " + ev.photos.length + " photos" : "");
    m.appendChild(n); a.appendChild(m); g.appendChild(a);
  });
}
var lbList = [], lbI = 0, lbTitle = "";
function renderEvent(ev) {
  var b = $("eventbody"); b.innerHTML = "";
  var k = document.createElement("div"); k.className = "kicker"; k.textContent = "The Empire Experience"; b.appendChild(k);
  var h = document.createElement("h2"); h.textContent = ev.title; b.appendChild(h);
  var meta = [ev.date, ev.where].filter(Boolean).join(" · ");
  if (meta) { var mm = document.createElement("div"); mm.className = "kicker"; mm.textContent = meta; b.appendChild(mm); }
  var d = document.createElement("p"); d.className = "lede"; d.textContent = ev.desc || "One of the nights Empire Seige has thrown or built with other creatives. The full story is being added."; b.appendChild(d);
  var gal = document.createElement("div"); gal.className = "gal";
  if (!ev.photos.length) { var e = document.createElement("p"); e.className = "note"; e.textContent = "Photos for this night are being added."; b.appendChild(e); }
  ev.photos.forEach(function (src, i) {
    var bt = document.createElement("button"); bt.type = "button"; bt.className = "gal-i"; bt.setAttribute("aria-label", ev.title + " photo " + (i + 1) + " of " + ev.photos.length);
    var im = document.createElement("img"); im.src = src; im.alt = ev.title + " photo " + (i + 1); im.loading = "lazy"; im.onerror = function () { bt.remove(); };
    bt.appendChild(im); bt.onclick = function () { openLightbox(ev, i); }; gal.appendChild(bt);
  });
  if (ev.photos.length) b.appendChild(gal);
  var nav = document.createElement("div"); nav.className = "row";
  var idx = EVENTS.indexOf(ev), nx = EVENTS[(idx + 1) % EVENTS.length];
  var a = document.createElement("a"); a.className = "btn ghost sm"; a.href = "#event-" + nx.id; a.textContent = "Next night: " + nx.title; nav.appendChild(a);
  b.appendChild(nav);
}
function openLightbox(ev, i) { lbList = ev.photos; lbI = i; lbTitle = ev.title; paintLightbox(); $("lightbox").hidden = false; $("lbclose").focus(); document.body.classList.add("locked"); }
function paintLightbox() { $("lbimg").src = lbList[lbI]; $("lbimg").alt = lbTitle + " photo " + (lbI + 1); $("lbcap").textContent = lbTitle + " · " + (lbI + 1) + " of " + lbList.length; $("lbprev").hidden = $("lbnext").hidden = lbList.length < 2; }
function closeLightbox() { if ($("lightbox").hidden) return; $("lightbox").hidden = true; document.body.classList.remove("locked"); }
$("lbclose").onclick = closeLightbox;
$("lbprev").onclick = function () { lbI = (lbI - 1 + lbList.length) % lbList.length; paintLightbox(); };
$("lbnext").onclick = function () { lbI = (lbI + 1) % lbList.length; paintLightbox(); };
$("lightbox").addEventListener("click", function (e) { if (e.target === $("lightbox")) closeLightbox(); });
document.addEventListener("keydown", function (e) {
  if ($("lightbox").hidden) return;
  if (e.key === "ArrowLeft") $("lbprev").click(); else if (e.key === "ArrowRight") $("lbnext").click();
});

/* if images/logo.png is missing, show a plain dot between Freedom and Culture */
(function () { var l = $("mottologo"); function dot() { if (l.parentNode) l.replaceWith("·"); } l.addEventListener("error", dot); if (l.complete && l.naturalWidth === 0) dot(); })();

setTre(document);
renderHold(0);
route();
