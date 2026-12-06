/* ============================================================
   Advent calendar 2026 - the entry points on every page.
   Source of advent-site.js: render-advent.js puts the strings from
   tools/advent-strings.js in place of STRINGS and writes the file.

   From 1 to 24 December (Prague date, asked from /api/advent) it adds:
     - a slim bar above the header with today's door
     - "Adventní kalendář" in the menu, in cranberry
     - today's offer in the homepage hero card (#heroSeason)
     - a line on the service page of today's treatment
   Outside those days it adds nothing, so no edits are needed on 25. 12.
   ============================================================ */
(function () {
  "use strict";
  var T = /*STRINGS*/null;
  if (!T || !window.fetch) return;

  var root = document.documentElement;
  // privacy.html is the one page translated in the browser: use the saved choice there.
  var saved = "";
  try { saved = localStorage.getItem("m4b-lang") || ""; } catch (e) {}
  var lang = (root.getAttribute("data-lang-fixed") || saved || root.lang || "cs").slice(0, 2);
  if (!T[lang]) lang = "cs";
  var t = T[lang];
  var cal = lang === "cs" ? "/adventni-kalendar/" : "/" + lang + "/adventni-kalendar/";
  var onCalendar = document.body.classList.contains("advent-page");

  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  };

  // One request per visit and 10 minutes; the answer only changes at midnight.
  function today(cb) {
    var key = "m4b-advent-" + lang;
    try {
      var c = JSON.parse(sessionStorage.getItem(key));
      if (c && Date.now() - c.t < 600000) return cb(c.d);
    } catch (e) {}
    fetch("/api/advent?lang=" + lang)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
        cb(d);
      })
      .catch(function () {});
  }

  today(function (d) {
    if (d.phase !== "live" || !d.today) return;
    var o = d.today;
    var fill = function (s) { return s.replace("{name}", o.name).replace("{deal}", o.deal || ""); };

    // menu item, after "Home"
    var nav = document.getElementById("main-nav");
    if (nav && !nav.querySelector(".nav-advent")) {
      var a = document.createElement("a");
      a.className = "nav-advent";
      a.href = onCalendar ? cal : cal + "?from=menu";
      a.textContent = t.menu;
      if (onCalendar) a.setAttribute("aria-current", "page");
      var first = nav.querySelector("a");
      nav.insertBefore(a, first ? first.nextSibling : null);
    }
    if (onCalendar) return;

    // slim bar above the header
    var header = document.querySelector(".site-header");
    if (header && !document.querySelector(".adv-bar")) {
      var bar = document.createElement("a");
      bar.className = "adv-bar";
      if (document.getElementById("advent")) {
        bar.href = "#advent";
        bar.addEventListener("click", function () { window.m4bAdvFrom = "topbar"; });
      } else bar.href = cal + "?from=topbar";
      bar.textContent = fill(t.barToday);
      header.parentNode.insertBefore(bar, header);
    }

    // homepage hero: the sign leads down to the calendar block on the same page
    var sign = document.getElementById("heroSeason");
    if (sign) {
      sign.classList.add("is-advent");
      sign.href = document.getElementById("advent") ? "#advent" : cal + "?from=hero";
      sign.addEventListener("click", function () { window.m4bAdvFrom = "hero"; });
      var sub = sign.querySelector(".hw-sign-sub");
      if (sub) sub.hidden = false;
    }

    // service page of today's treatment
    var m = location.pathname.match(/\/masaze\/([^\/]+)\/?$/);
    var lead = document.querySelector(".service-lead");
    if (m && o.slug && m[1] === o.slug && lead) {
      var p = document.createElement("p");
      p.className = "adv-service";
      p.innerHTML = "🎄 " + esc(fill(t.serviceLine)) + ' <a href="' + cal + '?from=service_page">' + esc(t.serviceLink) + "</a>";
      lead.parentNode.insertBefore(p, lead.nextSibling);
    }
  });
})();
