/* ============================================================
   Advent calendar 2026 - the page at /adventni-kalendar/.
   Asks /api/advent for today's door (Prague date on the server),
   opens it into a popup that already shows the visitor's code, and
   sends the form back to /api/advent to confirm it.
   ============================================================ */
(function () {
  "use strict";
  var root = document.getElementById("advent");
  if (!root) return;

  var lang = root.getAttribute("data-lang") || "cs";
  var S = JSON.parse(document.getElementById("advStrings").textContent);
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cal = document.getElementById("advCal");
  var status = document.getElementById("advStatus");
  var openBtn = document.getElementById("advOpenToday");
  var ov = document.getElementById("advOv");
  var pop = document.getElementById("advPop");
  var toast = document.getElementById("advToast");
  var today = null, opener = null, toastTimer = 0, widgetId = null, token = "";

  // Where the visitor came from: ?from=hero|topbar|menu|service_page
  var embed = root.getAttribute("data-embed") === "1";
  var placement = (location.search.match(/[?&]from=([a-z_]+)/) || [])[1] || (embed ? "home_section" : "calendar_page");
  // the home page hero sign sets this when clicked
  var where = function () { return window.m4bAdvFrom || placement; };

  var fill = function (s, v) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; });
  };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var czk = function (n) { return n.toLocaleString("cs-CZ").replace(/\s/g, " ") + " Kč"; };
  var track = function (name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params);
  };

  /* ---------- decoration ---------- */
  var baubles = root.querySelector(".adv-baubles");
  if (baubles) {
    var cols = ["#9E2B2B", "#D7B46E", "#F3EBDA", "#9E2B2B", "#D7B46E"];
    var g = "";
    for (var i = 0; i < 13; i++) {
      var x = 40 + i * 76, y = 18 + 22 * Math.sin(Math.PI * ((x / 1000 * 2) % 1));
      var r = i % 2 ? 9 : 12, cy = y + 10 + r;
      g += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 10) + '" stroke="#B08A45" stroke-width="1.5"/>' +
        '<circle cx="' + x + '" cy="' + cy + '" r="' + r + '" fill="' + cols[i % 5] + '"/>' +
        '<circle cx="' + x + '" cy="' + cy + '" r="' + r + '" fill="url(#advBauble)"/>';
    }
    baubles.innerHTML = g;
  }
  if (!reduced) {
    var snow = root.querySelector(".adv-snow"), flakes = "";
    for (var f = 0; f < 46; f++) {
      flakes += '<i style="left:' + (Math.random() * 100).toFixed(1) + "%;--s:" + (2 + Math.random() * 4).toFixed(1) +
        "px;--t:" + (9 + Math.random() * 10).toFixed(1) + "s;--dl:-" + (Math.random() * 18).toFixed(1) +
        "s;--x:" + (Math.random() * 80 - 40).toFixed(0) + 'px"></i>';
    }
    snow.innerHTML = flakes;
  }

  /* ---------- doors ---------- */
  function setDoors(data) {
    var past = {};
    (data.past || []).forEach(function (o) { past[o.day] = o; });
    Array.prototype.forEach.call(cal.querySelectorAll(".adv-door"), function (btn) {
      var d = +btn.getAttribute("data-d");
      var inner = btn.querySelector(".adv-in");
      btn.classList.remove("is-past", "is-today", "is-future");
      if (data.today && d === data.today.day) {
        btn.classList.add("is-today");
        btn.removeAttribute("aria-disabled");
        btn.setAttribute("aria-label", fill(S.doorToday, { d: d }));
        inner.innerHTML = '<span class="adv-pc">' + esc(data.today.badge) + '</span><span class="adv-pn">' + esc(data.today.name) + "</span>";
      } else if (past[d]) {
        btn.classList.add("is-past");
        btn.setAttribute("aria-disabled", "true");
        btn.setAttribute("aria-label", fill(S.doorPast, { d: d }) + ", " + past[d].name + ", " + past[d].deal);
        inner.innerHTML = '<span class="adv-pc">' + esc(past[d].badge) + '</span><span class="adv-pn">' + esc(past[d].name) +
          '</span><span class="adv-ended">' + esc(S.ended) + "</span>";
      } else {
        btn.classList.add("is-future");
        btn.setAttribute("aria-disabled", "true");
        btn.setAttribute("aria-label", fill(S.doorFuture, { d: d }));
        inner.innerHTML = "";
      }
    });
  }

  function showToast(text) {
    toast.textContent = text;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 2600);
  }

  cal.addEventListener("click", function (e) {
    var btn = e.target.closest(".adv-door");
    if (!btn) return;
    if (btn.classList.contains("is-today")) openToday(btn);
    else if (btn.classList.contains("is-future")) showToast(fill(S.notYet, { d: btn.getAttribute("data-d") }));
  });
  openBtn.addEventListener("click", function () { openToday(openBtn); });

  /* ---------- popup ---------- */
  var ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  function makeCode(day) {
    var n = new Uint32Array(4), s = "";
    (window.crypto || window.msCrypto).getRandomValues(n);
    for (var i = 0; i < 4; i++) s += ABC[n[i] % ABC.length];
    return "M4B-" + (day < 10 ? "0" : "") + day + "-" + s;
  }

  // Turnstile is loaded only when a visitor opens today's door, so it doesn't slow the page.
  function loadTurnstile() {
    if (window.turnstile || document.getElementById("advTsJs")) return;
    var sc = document.createElement("script");
    sc.id = "advTsJs"; sc.async = true;
    sc.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    document.head.appendChild(sc);
  }

  function openToday(from) {
    if (!today) return;
    loadTurnstile();
    opener = from || document.activeElement;
    var door = cal.querySelector(".adv-door.is-today");
    if (door) door.classList.add("is-open");
    setTimeout(showForm, door && !reduced ? 650 : 0);
  }

  function showForm() {
    var o = today;
    var code = makeCode(o.day);
    var price = !o.price
      ? '<p class="adv-price">' + esc(fill(S.anyTreatment, { pct: o.pct })) + "</p>"
      : o.kind === "gift"
        ? '<p class="adv-price">' + czk(o.price) + '</p><p class="adv-gift">🎁 ' + esc(o.deal) + "</p>"
        : '<p class="adv-price"><s>' + czk(o.price) + "</s>" + czk(o.newPrice) + "</p>";
    pop.innerHTML =
      '<button type="button" class="adv-x" aria-label="' + esc(S.close) + '">×</button>' +
      '<div class="adv-medal' + (o.badge.length > 5 ? " is-long" : "") + '" aria-hidden="true"><b>' + esc(o.badge) + "</b><small>" + o.day + '. 12.</small></div>' +
      '<h2 id="advPopT">' + esc(o.name) + "</h2>" +
      '<p class="adv-note">' + esc(fill(S.popToday, { d: o.day })) + " " + esc(S.popNote) + "</p>" +
      price +
      '<div class="adv-tag"><small>' + esc(S.codeLbl) + '</small><span class="adv-code">' + code + "</span></div>" +
      '<p class="adv-note" style="margin-bottom:14px">' + esc(S.codeHint) + "</p>" +
      '<form class="adv-form" novalidate>' +
        '<label>' + esc(S.fName) + '<input type="text" name="name" autocomplete="name" required></label>' +
        '<label>' + esc(S.fPhone) + '<input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="+420" required></label>' +
        '<label>' + esc(S.fEmail) + '<input type="email" name="email" autocomplete="email" required></label>' +
        '<div class="adv-hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
        '<label class="adv-chk"><input type="checkbox" name="consent" required><span>' + esc(S.consent) +
          ' <a href="' + esc(S.privacyHref) + '" target="_blank" rel="noopener">' + esc(S.privacy) + "</a></span></label>" +
        '<div class="adv-ts"></div>' +
        '<p class="adv-err" role="alert"></p>' +
        '<button type="submit" class="adv-btn">' + esc(S.submit) + "</button>" +
      "</form>";
    pop.setAttribute("data-code", code);
    ov.hidden = false;
    document.body.style.overflow = "hidden";
    renderCaptcha();
    pop.querySelector("[name=name]").focus();
  }

  function renderCaptcha() {
    token = ""; widgetId = null;
    var box = pop.querySelector(".adv-ts");
    if (!box) return;
    var tries = 0;
    (function go() {
      if (window.turnstile && window.turnstile.render) {
        widgetId = window.turnstile.render(box, {
          sitekey: S.siteKey, language: lang, theme: "light", size: "flexible",
          callback: function (t) { token = t; },
          "expired-callback": function () { token = ""; }
        });
      } else if (tries++ < 50) setTimeout(go, 200);
    })();
  }

  function closePop() {
    if (ov.hidden) return;
    ov.hidden = true;
    document.body.style.overflow = "";
    if (widgetId != null && window.turnstile) { try { window.turnstile.remove(widgetId); } catch (e) {} }
    var door = cal.querySelector(".adv-door.is-today");
    if (door) door.classList.remove("is-open");
    if (opener && opener.focus) opener.focus();
  }

  ov.addEventListener("click", function (e) {
    if (e.target === ov || e.target.closest(".adv-x")) closePop();
  });
  document.addEventListener("keydown", function (e) {
    if (ov.hidden) return;
    if (e.key === "Escape") { closePop(); return; }
    if (e.key !== "Tab") return;
    // Keep focus inside the popup.
    var f = pop.querySelectorAll('button, a[href], input:not([tabindex="-1"]), iframe');
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  pop.addEventListener("submit", function (e) {
    e.preventDefault();
    var form = e.target, err = form.querySelector(".adv-err"), btn = form.querySelector("button[type=submit]");
    var v = function (n) { return form.querySelector("[name=" + n + "]").value.trim(); };
    var name = v("name"), phone = v("phone"), email = v("email");
    if (!name || phone.replace(/\D/g, "").length < 9 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      err.textContent = S.errFields; return;
    }
    if (!form.querySelector("[name=consent]").checked) { err.textContent = S.errConsent; return; }
    if (!token) { err.textContent = S.errCaptcha; return; }
    err.textContent = "";
    btn.disabled = true; btn.textContent = S.sending;

    fetch("/api/advent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name, phone: phone, email: email, lang: lang, consent: true,
        website: v("website"), turnstile: token, code: pop.getAttribute("data-code"), placement: where()
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d.ok) throw d.error || "send";
        if (!d.existing) {
          var lead = { lead_source: "advent_calendar", treatment: d.treatment, campaign: "advent_2026",
            language: lang, link_placement: where() };
          if (d.value) { lead.value = d.value; lead.currency = "CZK"; }
          track("generate_lead", lead);
        }
        done(d);
      })
      .catch(function (code) {
        btn.disabled = false; btn.textContent = S.submit;
        err.textContent = code === "captcha" ? S.errCaptcha : code === "closed" ? S.errClosed
          : (code === "phone" || code === "email" || code === "missing") ? S.errFields : S.errSend;
        if (widgetId != null && window.turnstile) { token = ""; window.turnstile.reset(widgetId); }
      });
  });

  function done(d) {
    pop.innerHTML =
      '<button type="button" class="adv-x" aria-label="' + esc(S.close) + '">×</button>' +
      '<div class="adv-done">' +
        '<h2 id="advPopT">' + esc(S.doneH) + "</h2>" +
        (d.existing ? '<p class="adv-note">' + esc(S.doneExisting) + "</p>" : "") +
        '<div class="adv-tag"><small>' + esc(S.codeLbl) + '</small><span class="adv-code">' + esc(d.code) + "</span></div>" +
        "<p>" + esc(fill(S.doneText, { name: today.name, deal: today.deal, until: d.expires })) + "</p>" +
        '<p class="adv-note">' + esc(S.doneCall) + "</p>" +
      "</div>";
    pop.focus();
  }

  /* ---------- load ---------- */
  fetch("/api/advent?lang=" + lang)
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .then(function (data) {
      status.textContent = "";
      if (embed && data.phase !== "live") return;   // the home page block is for December only
      if (embed) root.hidden = false;
      if (data.phase === "live") {
        today = data.today;
        setDoors(data);
        if (today) {
          openBtn.classList.remove("is-pending");
          openBtn.removeAttribute("aria-hidden"); openBtn.removeAttribute("tabindex");
        } else openBtn.hidden = true;
      } else {
        openBtn.hidden = true;
        document.getElementById("advLive").hidden = true;
        root.querySelector(".adv-intro").hidden = data.phase !== "before";
        document.getElementById(data.phase === "before" ? "advBefore" : "advAfter").hidden = false;
        document.getElementById("advInfo").hidden = data.phase !== "before";
      }
    })
    .catch(function () { openBtn.hidden = true; status.textContent = S.loadError; });
})();
