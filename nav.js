// Altora shared nav: single source of truth, injected on every page.
// Edit THIS file only; every page loads it next to the GoatCounter tag.
(function () {
  var SPORTS = [
    ["record-football.html",   "⚽", "Football",   "#3b82f6"],
    ["record-basketball.html", "🏀", "Basketball", "#f97316"],
    ["record-handball.html",   "🤾", "Handball",   "#14b8a6"],
    ["record-darts.html",      "🎯", "Darts",      "#ef4444"],
    ["record-snooker.html",    "🎱", "Snooker",    "#22c55e"],
    ["record-rugby.html",      "🏉", "Rugby",      "#facc15"],
    ["record-tennis.html",     "🎾", "Tennis",     "#ec4899"],
    ["record-esports.html",    "🎮", "Esports",    "#8b5cf6"],
    ["record-internationals.html", "🌍", "Internationals", "#2dd4bf"],
    ["record-trading.html",    "📈", "Trading",    "#e8b84b"]
  ];
  var MAIN = [
    ["today.html", "Today"],
    ["record.html", "Records"],
    ["start-here.html", "Start here"],
    ["methodology.html", "How it works"],
    ["about.html", "About"]
  ];
  var MORE = [
    ["faq.html", "FAQ"],
    ["research-log.html", "Research log"],
    ["corrections.html", "Corrections"],
    ["reviews.html", "Reviews"]
  ];
  var GUIDES = "https://whop.com/altora-analytics";
  var XURL = "https://x.com/AltoraAnalytics";
  var here = (location.pathname.split("/").pop() || "index.html");

  var MARK = "<img src='/assets/img/logo-mark-160.webp' width='32' height='32' alt='' style='border-radius:8px;display:block'>";

  var F = "'Inter',system-ui,-apple-system,'Segoe UI',Arial,sans-serif";
  var css = document.createElement("style");
  css.textContent =
    ".alt-nav{position:sticky;top:0;z-index:999;background:rgba(11,18,32,.86);backdrop-filter:saturate(1.4) blur(12px);" +
    "-webkit-backdrop-filter:saturate(1.4) blur(12px);border-bottom:1px solid rgba(148,163,184,.14);font-family:" + F + "}" +
    ".alt-nav *{box-sizing:border-box}" +
    ".alt-nav .r1{display:flex;align-items:center;gap:20px;max-width:1120px;margin:0 auto;padding:10px 20px;min-height:60px}" +
    ".alt-nav .brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:#f1f4f9;" +
    "font:700 18px/1 'Inter Tight'," + F + ";letter-spacing:-.02em;flex:none}" +
    ".alt-nav .brand span{color:#8a96a8;font-weight:500}" +
    ".alt-nav .links{display:flex;align-items:center;gap:4px;margin-left:auto}" +
    ".alt-nav .links a,.alt-nav .more>button{color:#c9d2de;text-decoration:none;font-size:15px;font-weight:500;" +
    "padding:8px 12px;border-radius:8px;background:none;border:0;font-family:inherit;cursor:pointer}" +
    ".alt-nav .links a:hover,.alt-nav .more>button:hover{color:#f1f4f9;background:rgba(148,163,184,.1)}" +
    ".alt-nav .links a.on{color:#f1f4f9;background:rgba(148,163,184,.12)}" +
    ".alt-nav .more{position:relative}" +
    ".alt-nav .menu{display:none;position:absolute;right:0;top:calc(100% + 6px);min-width:190px;padding:6px;" +
    "background:#121b2d;border:1px solid rgba(148,163,184,.24);border-radius:12px;box-shadow:0 18px 40px -12px rgba(0,0,0,.6)}" +
    ".alt-nav .menu a{display:block}" +
    ".alt-nav .more.open .menu{display:block}" +
    ".alt-nav .guides{margin-left:8px;color:#0a0f18!important;background:#f1f4f9!important;font-weight:600!important;border-radius:999px!important;padding:8px 16px!important}" +
    ".alt-nav .xf{display:inline-flex;align-items:center;gap:6px;flex:none;margin-left:-8px;height:36px;padding:0 14px;border-radius:999px;" +
    "border:1px solid rgba(148,163,184,.4);color:#f1f4f9;text-decoration:none;font-size:15px;font-weight:600;white-space:nowrap}" +
    ".alt-nav .xf:hover{background:rgba(148,163,184,.14);border-color:#f1f4f9}" +
    ".alt-nav .burger{display:none;margin-left:auto;align-items:center;justify-content:center;width:44px;height:44px;" +
    "border-radius:10px;border:1px solid rgba(148,163,184,.24);background:none;color:#f1f4f9;cursor:pointer}" +
    ".alt-nav .chips{display:flex;gap:8px;overflow-x:auto;max-width:1120px;margin:0 auto;padding:0 20px 10px;scrollbar-width:none}" +
    ".alt-nav .chips::-webkit-scrollbar{display:none}" +
    ".alt-nav .chips a{flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 13px;" +
    "border:1px solid rgba(148,163,184,.16);border-radius:999px;color:#c9d2de;text-decoration:none;font-size:14px;font-weight:500}" +
    ".alt-nav .chips a i{width:8px;height:8px;border-radius:50%;background:var(--c);flex:none}" +
    ".alt-nav .chips a:hover{border-color:var(--c);color:#f1f4f9}" +
    ".alt-nav .chips a.on{border-color:var(--c);color:#f1f4f9;background:color-mix(in srgb,var(--c) 16%,transparent)}" +
    ".alt-nav a:focus-visible,.alt-nav button:focus-visible{outline:2px solid #3fa9ff;outline-offset:2px}" +
    "@media(max-width:1040px){.alt-nav .links a,.alt-nav .more>button{padding:8px 9px}}.alt-nav .links>a,.alt-nav .more>button{white-space:nowrap}" +
    "@media(max-width:980px){.alt-nav .burger{display:inline-flex;order:2;margin-left:0}.alt-nav .xf{order:1;margin-left:auto;height:44px}" +
    ".alt-nav .links{display:none;position:absolute;left:0;right:0;top:100%;flex-direction:column;align-items:stretch;gap:2px;" +
    "padding:10px 16px 16px;background:#0e1729;border-bottom:1px solid rgba(148,163,184,.24)}" +
    ".alt-nav.open .links{display:flex}.alt-nav .links a,.alt-nav .more>button{padding:12px;font-size:16px;text-align:left}" +
    ".alt-nav .more>button{display:none}.alt-nav .menu{display:block;position:static;box-shadow:none;border:0;padding:0;background:none}" +
    ".alt-nav .guides{margin:8px 0 0;text-align:center}}" +
    "@media(max-width:480px){.alt-nav .r1{gap:8px;padding:8px 14px}.alt-nav .brand{font-size:16px;gap:8px}.alt-nav .xf{padding:0 12px;font-size:14px}.alt-nav .xf .on-w{display:none}}" +
    "@media(max-width:350px){.alt-nav .brand span{display:none}}";
  document.head.appendChild(css);

  function a(l, extra) {
    var cls = (here === l[0] ? "on" : "") + (extra ? " " + extra : "");
    return "<a href='" + l[0] + "'" + (cls.trim() ? " class='" + cls.trim() + "'" : "") + ">" + l[1] + "</a>";
  }
  var nav = document.createElement("nav");
  nav.className = "alt-nav";
  nav.setAttribute("aria-label", "Site");
  nav.innerHTML =
    "<div class='r1'><a class='brand' href='index.html'>" + MARK + "Altora <span>Analytics</span></a>" +
    "<button class='burger' aria-expanded='false' aria-label='Menu'>" +
    "<svg width='20' height='20' viewBox='0 0 20 20' aria-hidden='true'><path d='M3 6h14M3 10h14M3 14h14' stroke='currentColor' stroke-width='1.8' stroke-linecap='round'/></svg></button>" +
    "<div class='links'>" + MAIN.map(function (l) { return a(l); }).join("") +
    "<div class='more'><button aria-expanded='false'>More ▾</button><div class='menu'>" +
    MORE.map(function (l) { return a(l); }).join("") + "</div></div>" +
    "<a class='guides' href='" + GUIDES + "'>Guides</a></div>" +
    "<a class='xf' href='" + XURL + "' target='_blank' rel='noopener' aria-label='Follow Altora Analytics on X'>Follow<span class='on-w'>on</span>" +
    "<svg width='14' height='14' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z'/></svg></a></div>" +
    "<div class='chips'>" + SPORTS.map(function (s) {
      return "<a href='" + s[0] + "' style='--c:" + s[3] + "'" + (here === s[0] ? " class='on' aria-current='page'" : "") +
             "><i></i>" + s[2] + "</a>";
    }).join("") + "</div>";
  document.body.insertBefore(nav, document.body.firstChild);

  nav.querySelector(".xf").addEventListener("click", function () {   // anonymous click count, so we can see if it works
    try { window.goatcounter.count({ path: "follow-on-x", title: "Follow on X button", event: true }); } catch (e) {}
  });
  var burger = nav.querySelector(".burger"), more = nav.querySelector(".more");
  burger.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
  });
  more.querySelector("button").addEventListener("click", function (e) {
    e.stopPropagation(); var o = more.classList.toggle("open");
    this.setAttribute("aria-expanded", o);
  });
  document.addEventListener("click", function () { more.classList.remove("open"); });
  var on = nav.querySelector(".chips a.on");
  if (on && on.scrollIntoView) on.scrollIntoView({ block: "nearest", inline: "center" });

  // site-wide signature (skip pages whose own footer already carries it)
  if (document.body.innerText.indexOf("Nothing deleted") === -1) {
    var sig = document.createElement("p");
    sig.style.cssText = "text-align:center;color:#8a96a8;font-size:14px;margin:34px 16px 22px;font-family:" + F;
    sig.textContent = "Every prediction tracked in public. Nothing deleted.";
    document.body.appendChild(sig);
  }
})();

  // ---- PWA plumbing + icons (2026-07-26; icons v3 2026-12-08): on every page ----
  (function () {
    function add(tag, attrs) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); document.head.appendChild(e); }
    if (!document.querySelector('link[rel="manifest"]')) add("link", { rel: "manifest", href: "/manifest.webmanifest" });
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute("content", "#0b1220"); else add("meta", { name: "theme-color", content: "#0b1220" });
    if (!document.querySelector('link[rel="apple-touch-icon"]')) add("link", { rel: "apple-touch-icon", href: "/assets/apple-touch-icon.png" });
    if (!document.querySelector('link[rel="icon"]')) add("link", { rel: "icon", type: "image/png", sizes: "32x32", href: "/assets/favicon-32.png" });
    if (!document.querySelector('link[href*="site.css"]')) add("link", { rel: "stylesheet", href: "/site.css?v=3" });
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("/sw.js").catch(function () {});
      });
    }
  })();
