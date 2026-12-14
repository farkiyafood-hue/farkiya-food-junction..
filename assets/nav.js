(function () {
if (window.__fnav) return;
window.__fnav = 1;

var raw = location.pathname.split("/").pop().toLowerCase();
var path = /\.html$/.test(raw) ? raw : "index.html";
var cur = path === "food.html" ? "menu.html" : path;

function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function ls(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
function rawCart() {
  var n = 0, a = ls("farkiya_cart_v2");
  Object.keys(a).forEach(function (k) { n += (a[k] && a[k].qty) | 0; });
  return n;
}
function rawOffers() {
  var n = 0, b = ls("farkiya_offers_cart_v1");
  Object.keys(b).forEach(function (k) { n += b[k] | 0; });
  return n;
}
function count() {
  return (window.FCart ? FCart.count() : rawCart()) + (window.FOffers ? FOffers.count() : rawOffers());
}
function badge() {
  var n = count();
  document.querySelectorAll("[data-cart-count]").forEach(function (b) {
    b.textContent = n > 0 ? n : "";
    b.style.display = n > 0 ? "" : "none";
  });
}
function acc() {
  var n = "";
  try { n = localStorage.getItem("farkiya_cust_name") || ""; } catch (e) {}
  return n ? n.split(" ")[0].slice(0, 9) : "Sign in";
}
function link(href, ic, label, bd) {
  return '<a href="' + href + '"' + (cur === href ? ' class="on"' : "") + "><i>" + ic + "</i>" + esc(label) +
    (bd ? '<span class="fn-bdg" data-cart-count></span>' : "") + "</a>";
}
function addStyle(css) {
  var s = document.createElement("style");
  s.textContent = css;
  document.head.appendChild(s);
}

var CSS =
".fn{position:fixed;top:0;left:0;right:0;z-index:300;background:rgba(9,11,9,.94);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-bottom:1px solid rgba(230,189,112,.2);padding-top:env(safe-area-inset-top,0px)}" +
".fn-in{display:flex;gap:2px;max-width:1100px;margin:0 auto;padding:6px 8px;overflow-x:auto}" +
".fn a,.fn button{flex:1 0 auto;min-width:54px;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px;border-radius:12px;border:0;background:transparent;color:#f4efe0;font:inherit;font-size:11px;text-decoration:none;cursor:pointer;position:relative;white-space:nowrap}" +
".fn a.on,.fn button:active{background:rgba(230,189,112,.16);color:#e6bd70}" +
".fn i{font-style:normal;font-size:18px;line-height:1.1}" +
".fn-bdg{position:absolute;top:0;right:6px;min-width:16px;height:16px;border-radius:8px;background:#e6bd70;color:#2c2308;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;padding:0 4px}" +
".fn-bdg:empty{display:none}" +
"body.fn-on .topbar .cart-link{display:none!important}";

function inner() {
  addStyle(CSS);
  var el = document.createElement("div");
  el.className = "fn";
  el.innerHTML = '<div class="fn-in">' +
    link("index.html", "🏠", "Home") +
    link("menu.html", "🍽️", "Menu") +
    '<button type="button" id="fnSearch"><i>🔍</i>Search</button>' +
    link("cart.html", "🛒", "Cart", true) +
    link("orders.html", "📦", "My Orders") +
    link("account.html", "👤", acc()) +
    "</div>";
  document.documentElement.appendChild(el);
  document.body.classList.add("fn-on");
  var h = el.offsetHeight;
  document.body.style.paddingTop = h + "px";
  addStyle(".sticky-tools{top:" + h + "px!important}");
  document.getElementById("fnSearch").onclick = function () {
    var inp = document.getElementById("search");
    if (inp) {
      inp.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(function () { inp.focus(); }, 350);
    } else {
      location.href = "index.html#search";
    }
  };
}

function home() {
  addStyle(".fp-nav a.on{background:rgba(230,189,112,.14);color:#e6bd70}");
  var nav = document.querySelector(".fp-nav");
  if (nav && !nav.querySelector("[data-home]")) {
    var h = document.createElement("a");
    h.href = "index.html";
    h.className = "on";
    h.setAttribute("data-home", "1");
    h.innerHTML = "<i>🏠</i>Home";
    h.onclick = function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); };
    nav.insertBefore(h, nav.firstChild);
  }
  if (location.hash === "#search") {
    var sb = document.getElementById("fpSearchBtn");
    if (sb) setTimeout(function () { sb.click(); }, 300);
  }
}

function ready(fn) {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
  else fn();
}
ready(function () {
  if (path === "index.html") home(); else inner();
  badge();
});
document.addEventListener("fcart:change", badge);
window.addEventListener("storage", badge);
})();
