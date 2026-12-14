(function () {
var CK = "farkiya_offers_cart_v1";
var TH = {
  green: "linear-gradient(160deg,#143a26,#0b1a12)",
  red: "linear-gradient(160deg,#4a1a1a,#1d0a0a)",
  gold: "linear-gradient(160deg,#4a3a10,#1a1405)"
};
var host = null, idx = 0, tms = 0, hold = false, down = 0, D = 4500;

function menu() { return window.FARKIYA_MENU || []; }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function p2(n) { return (n < 10 ? "0" : "") + n; }

function parse(str, isEnd) {
  if (!str) return null;
  var s = String(str).trim().replace(" ", "T");
  if (s.length <= 10) s += isEnd ? "T23:59:59" : "T00:00:00";
  else if (s.length === 16) s += ":00";
  var d = new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

function pick(it) {
  var m = menu(), f = String(it.find || "").toLowerCase().trim(), sl = it.slug;
  for (var i = 0; i < m.length; i++) {
    if (sl) { if (m[i].slug === sl) return m[i]; }
    else if (f && String(m[i].name).toLowerCase().indexOf(f) > -1) return m[i];
  }
  return null;
}

function resolve(o, why) {
  if (!o || !o.id) return null;
  if (o.enabled === false) { if (why) why.push("enabled: false hai"); return null; }
  var now = new Date(), st = parse(o.start, false), en = parse(o.end, true);
  if (st && now < st) { if (why) why.push("abhi shuru nahi hua"); return null; }
  if (en && now > en) { if (why) why.push("date khatam ho gayi"); return null; }
  var price = Number(o.price);
  if (!(price > 0)) { if (why) why.push("price galat hai"); return null; }
  var parts = [], list = o.items || [];
  for (var i = 0; i < list.length; i++) {
    var m = pick(list[i]);
    if (!m) { if (why) why.push("menu me nahi mila: " + (list[i].find || list[i].slug)); return null; }
    parts.push({ item: m, qty: Number(list[i].qty) || 1 });
  }
  if (!parts.length) { if (why) why.push("items khali hain"); return null; }
  return {
    id: String(o.id), title: String(o.title || "Offer"), tag: String(o.tag || "Offer"),
    subtitle: String(o.subtitle || ""), theme: o.theme, price: price,
    oldPrice: Number(o.oldPrice) || 0, end: en, parts: parts,
    text: parts.map(function (p) { return p.qty + " " + p.item.name; }).join(" + ")
  };
}
function active() {
  return (window.FARKIYA_OFFERS || []).map(function (o) { return resolve(o); }).filter(Boolean);
}

function load() { try { return JSON.parse(localStorage.getItem(CK)) || {}; } catch (e) { return {}; } }
function save(c) { try { localStorage.setItem(CK, JSON.stringify(c)); } catch (e) {} }

function oitems() {
  var c = load(), out = [];
  active().forEach(function (o) {
    var q = c[o.id] | 0;
    if (q > 0) out.push({ id: o.id, offer: o, qty: q, price: o.price, sub: o.price * q });
  });
  return out;
}
function ocount() { return oitems().reduce(function (n, i) { return n + i.qty; }, 0); }
function ototal() { return oitems().reduce(function (n, i) { return n + i.sub; }, 0); }

function badge() {
  var n = ocount() + (window.FCart ? FCart.count() : 0);
  document.querySelectorAll("[data-cart-count]").forEach(function (b) {
    b.textContent = n > 0 ? n : "";
    b.style.display = n > 0 ? "" : "none";
  });
}
function labels() {
  if (!host) return;
  var c = load();
  host.querySelectorAll(".ofs-btn[data-oid]").forEach(function (b) {
    var q = c[b.getAttribute("data-oid")] | 0;
    b.textContent = q > 0 ? "✓ Cart me hai (" + q + ") · aur jodein" : "Offer add karein";
  });
}
function notify() {
  if (window.FCart) FCart.refresh();
  else { badge(); labels(); }
}
function ochange(id, d) {
  var c = load(), q = (c[id] | 0) + d;
  if (q > 10) q = 10;
  if (q <= 0) delete c[id]; else c[id] = q;
  save(c);
  notify();
}
function oclear() { save({}); notify(); }

document.addEventListener("fcart:change", function () { badge(); labels(); });

var css =
".ofs{position:relative;height:420px;margin:14px 0 6px;border-radius:22px;overflow:hidden;border:1px solid rgba(230,189,112,.28);user-select:none;-webkit-user-select:none;touch-action:manipulation}" +
".ofs-bars{position:absolute;top:12px;left:14px;right:14px;display:flex;gap:4px;z-index:3}" +
".ofs-bar{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.25);overflow:hidden}" +
".ofs-bar i{display:block;height:100%;width:0;background:#e6bd70}" +
".ofs-slide{position:absolute;inset:0;padding:30px 16px 16px;display:flex;flex-direction:column;opacity:0;transition:opacity .4s;color:#f4efe0;box-sizing:border-box}" +
".ofs-pill{align-self:flex-start;font-size:12px;font-weight:600;padding:4px 11px;border-radius:12px;background:rgba(230,189,112,.18);color:#e6bd70}" +
".ofs-art{flex:1;display:flex;align-items:center;justify-content:center;gap:8px;animation:ofs-float 3s ease-in-out infinite}" +
".ofs-ph{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0}" +
".ofs-im{position:relative;width:min(112px,27vw);aspect-ratio:1/1;border-radius:18px;overflow:hidden;background:#0f140f;border:1px solid rgba(230,189,112,.4)}" +
".ofs-im img{width:100%;height:100%;object-fit:cover;display:block}" +
".ofs-im b{position:absolute;right:6px;bottom:6px;background:#e6bd70;color:#2c2308;font-size:12px;padding:1px 7px;border-radius:10px}" +
".ofs-ph span{font-size:12px;color:#e6dcc0;text-align:center;max-width:min(112px,27vw);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
".ofs-plus{font-style:normal;font-size:26px;color:#e6bd70;font-weight:700;margin-bottom:18px}" +
".ofs-t{font-size:24px;font-weight:700;margin:0;color:#f4efe0;line-height:1.2}" +
".ofs-s{font-size:13px;margin:3px 0 10px;color:#cfc8b2}" +
".ofs-p{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}" +
".ofs-old{font-size:17px;color:#a9a28c;text-decoration:line-through}" +
".ofs-new{font-size:40px;font-weight:700;color:#e6bd70;display:inline-block;animation:ofs-pulse 1.8s ease-in-out infinite}" +
".ofs-save{font-size:12px;font-weight:600;background:#e6bd70;color:#2c2308;padding:2px 9px;border-radius:10px}" +
".ofs-d{font-size:13px;margin:8px 0 12px;color:#cfc8b2}" +
".ofs-d b{color:#e6bd70;font-weight:700;margin-left:4px}" +
".ofs-btn{width:100%;padding:13px;border:0;border-radius:14px;background:#e6bd70;color:#2c2308;font-size:16px;font-weight:700;cursor:pointer}" +
".ofs-dbg{background:#182018;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:13px;color:#f4efe0;line-height:1.6}" +
"@keyframes ofs-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}" +
"@keyframes ofs-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}";
var st = document.createElement("style");
st.textContent = css;
document.head.appendChild(st);

function slide(o, i) {
  var th = TH[o.theme] || TH[["green", "red", "gold"][i % 3]];
  var ph = o.parts.map(function (p) {
    return '<div class="ofs-ph"><div class="ofs-im"><img src="assets/menu/' + encodeURIComponent(p.item.slug) + '.jpg" alt="' + esc(p.item.name) + '" onerror="this.style.visibility=\'hidden\'">' +
      (p.qty > 1 ? "<b>×" + p.qty + "</b>" : "") + "</div><span>" + esc(p.item.name) + "</span></div>";
  }).join('<i class="ofs-plus">+</i>');
  var save = o.oldPrice > o.price ? '<span class="ofs-save">₹' + (o.oldPrice - o.price) + " bachat</span>" : "";
  var old = o.oldPrice > o.price ? '<span class="ofs-old">₹' + o.oldPrice + "</span>" : "";
  var timer = o.end ? '<div class="ofs-d" data-end="' + o.end.getTime() + '">Offer khatam hone me <b></b></div>' : '<div class="ofs-d">&nbsp;</div>';
  return '<div class="ofs-slide" style="background:' + th + '">' +
    '<span class="ofs-pill">' + esc(o.tag) + "</span>" +
    '<div class="ofs-art">' + ph + "</div>" +
    '<p class="ofs-t">' + esc(o.title) + "</p>" +
    '<p class="ofs-s">' + esc(o.subtitle) + "</p>" +
    '<div class="ofs-p">' + old + '<span class="ofs-new">₹' + o.price + "</span>" + save + "</div>" +
    timer +
    '<button class="ofs-btn" data-oid="' + esc(o.id) + '">Offer add karein</button></div>';
}

function debugHTML() {
  var list = window.FARKIYA_OFFERS || [];
  var h = '<div class="ofs-dbg"><b>Offer jaanch</b>';
  list.forEach(function (o) {
    var why = [], r = resolve(o, why);
    var items = (o.items || []).map(function (it) {
      var m = pick(it);
      return esc(it.find || it.slug) + " → " + (m ? esc(m.name) + " (" + esc(m.slug) + ")" : "NAHI MILA");
    }).join("<br>");
    h += "<p><b>" + esc(o.id) + "</b>: " + (r ? "dikh raha hai ✓" : "nahi dikh raha (" + esc(why.join(", ")) + ")") + "<br>" + items + "</p>";
  });
  if (!list.length) h += "<p>Koi offer nahi mila.</p>";
  return h + "</div>";
}

function show(n) {
  if (!host) return;
  var sl = host.querySelectorAll(".ofs-slide"), br = host.querySelectorAll(".ofs-bar i");
  if (!sl.length) return;
  idx = (n + sl.length) % sl.length;
  tms = 0;
  sl.forEach(function (e, k) {
    e.style.opacity = k === idx ? 1 : 0;
    e.style.pointerEvents = k === idx ? "auto" : "none";
  });
  br.forEach(function (e, k) { e.style.width = k < idx ? "100%" : "0%"; });
}

function ticker() {
  if (!host) return;
  var now = Date.now(), expired = false;
  host.querySelectorAll("[data-end]").forEach(function (el) {
    var l = Math.floor((Number(el.getAttribute("data-end")) - now) / 1000);
    if (l <= 0) { expired = true; return; }
    var dd = Math.floor(l / 86400), h = Math.floor((l % 86400) / 3600), m = Math.floor((l % 3600) / 60), s = l % 60;
    el.querySelector("b").textContent = (dd ? dd + " din " : "") + p2(h) + ":" + p2(m) + ":" + p2(s);
  });
  if (expired) render();
}

function render() {
  host = document.getElementById("offerStory");
  if (!host) return;
  var list = active();
  var dbg = /offercheck/.test(location.search) ? debugHTML() : "";
  if (!list.length) { host.innerHTML = dbg; return; }
  var bars = list.length > 1
    ? '<div class="ofs-bars">' + list.map(function () { return '<div class="ofs-bar"><i></i></div>'; }).join("") + "</div>"
    : "";
  host.innerHTML = dbg + '<div class="ofs" id="ofs">' + bars + list.map(slide).join("") + "</div>";
  show(0);
  labels();
  ticker();
}

setInterval(function () {
  if (!host || hold) return;
  var sl = host.querySelectorAll(".ofs-slide");
  if (sl.length < 2) return;
  tms += 100;
  var br = host.querySelectorAll(".ofs-bar i");
  if (br[idx]) br[idx].style.width = Math.min(100, tms / D * 100) + "%";
  if (tms >= D) show(idx + 1);
}, 100);
setInterval(ticker, 1000);

document.addEventListener("pointerdown", function (e) {
  var f = e.target.closest && e.target.closest("#ofs");
  if (!f || e.target.closest("button")) return;
  hold = true;
  down = Date.now();
});
document.addEventListener("pointerup", function (e) {
  if (!hold) return;
  hold = false;
  var f = e.target.closest && e.target.closest("#ofs");
  if (!f || e.target.closest("button")) return;
  if (Date.now() - down < 300) {
    var r = f.getBoundingClientRect();
    show(e.clientX - r.left < r.width * 0.35 ? idx - 1 : idx + 1);
  }
});
document.addEventListener("pointercancel", function () { hold = false; });
document.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest(".ofs-btn[data-oid]");
  if (b) ochange(b.getAttribute("data-oid"), 1);
});

window.FOffers = { active: active, items: oitems, count: ocount, total: ototal, change: ochange, clear: oclear };

function start() { render(); badge(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
