/* ============================================================
   Massage 4 Beauty — interactions
   · Language switch (CZ / EN / RU) with localStorage memory
   · Price-list rendering from content.js
   · Contact form (front-end confirmation only)
   ============================================================ */
(function () {
  "use strict";

  var SUPPORTED = ["cs", "en", "ru"];

  /* ---- Click-to-load map (/kontakt/) ----
     The Google Maps iframe is created only when the visitor asks for it,
     so no data goes to Google on a normal page view. */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".map-load");
    if (!btn) return;
    var box = btn.closest(".map-embed");
    var frame = document.createElement("iframe");
    frame.src = box.getAttribute("data-map-src");
    frame.title = box.getAttribute("data-map-title") || "Google Maps";
    frame.loading = "lazy";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    frame.setAttribute("allowfullscreen", "");
    box.innerHTML = "";
    box.appendChild(frame);
    box.classList.add("is-loaded");
  });

  /* ---- Services mega menu ----
     CSS opens it on hover and keyboard focus. This adds the first-tap-opens
     behaviour for touch screens, Escape / outside-click to close, and keeps
     aria-expanded truthful for screen readers. */
  /* ---- Mobile menu (burger) ----
     Under 1080px the header nav is hidden; the burger shows it as a panel. */
  document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector(".site-header");
    var toggle = header && header.querySelector(".nav-toggle");
    if (!toggle) return;
    var wide = window.matchMedia("(min-width: 1081px)");

    function setNav(open) {
      header.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }
    toggle.addEventListener("click", function () {
      setNav(!header.classList.contains("nav-open"));
    });
    // any link in the panel closes it (home-page #anchors stay on the page)
    header.querySelector(".main-nav").addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) {
        setNav(false);
        toggle.focus();
      }
    });
    var onWide = function () { if (wide.matches) setNav(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide); else wide.addListener(onWide);
  });

  document.addEventListener("DOMContentLoaded", function () {
    var noHover = window.matchMedia && window.matchMedia("(hover: none)").matches;
    var mobile = window.matchMedia("(max-width: 1080px)");
    // privacy.html has one menu per language, so wire each one
    Array.prototype.forEach.call(document.querySelectorAll(".nav-services"), function (menu) {
      var trigger = menu.querySelector(".nav-services-link");

      function setOpen(open) {
        menu.classList.toggle("is-open", open);
        trigger.setAttribute("aria-expanded", open ? "true" : "false");
      }
      function shown() {
        return menu.classList.contains("is-open") || menu.matches(":hover") || menu.matches(":focus-within");
      }

      trigger.addEventListener("click", function (e) {
        // in the burger panel the services list is already shown, so let the link work
        if (noHover && !mobile.matches && !menu.classList.contains("is-open")) {
          e.preventDefault();
          setOpen(true);
        }
      });
      menu.addEventListener("mouseenter", function () { trigger.setAttribute("aria-expanded", "true"); });
      menu.addEventListener("mouseleave", function () {
        menu.classList.remove("is-suppressed");
        if (!shown()) setOpen(false);
      });
      menu.addEventListener("focusin", function () {
        if (!menu.classList.contains("is-suppressed")) trigger.setAttribute("aria-expanded", "true");
      });
      menu.addEventListener("focusout", function () {
        setTimeout(function () {
          if (menu.matches(":focus-within")) return;
          menu.classList.remove("is-suppressed");
          if (!shown()) setOpen(false);
        }, 0);
      });
      document.addEventListener("click", function (e) {
        if (!menu.contains(e.target)) setOpen(false);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && shown()) {
          setOpen(false);
          // keep focus on the trigger but hold the panel shut until focus or the pointer leaves
          menu.classList.add("is-suppressed");
          trigger.focus();
        }
      });
    });
  });

  /* ---- GA4 events ----
     Each page's <head> holds analytics_storage at denied until the cookie
     banner is accepted; until then Google receives these only as cookieless
     pings. No event carries the visitor's name, contact or message. */
  function track(name, params) {
    if (typeof window.gtag === "function") window.gtag("event", name, params || {});
  }

  // A treatment's price in CZK, read from content.js so it follows every price
  // change. The form's option values are the treatment names in the page's
  // language; the gift voucher has no fixed price, so it gets no value.
  function treatmentPrice(treatment) {
    var content = window.CONTENT;
    if (!treatment || !content) return null;
    var langs = ["cs", "en", "ru"];
    for (var i = 0; i < langs.length; i++) {
      var data = content[langs[i]];
      if (!data) continue;
      var items = (data.facial || []).concat(data.body || []);
      for (var j = 0; j < items.length; j++) {
        if (items[j].name === treatment) return items[j].price;
      }
    }
    return null;
  }

  // Phone, e-mail and booking-button clicks, on every page
  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest("a[href]") : null;
    if (!link) return;
    var href = link.getAttribute("href") || "";
    var area = link.closest("[id], header, nav, footer");
    var params = { link_placement: area ? (area.id || area.tagName.toLowerCase()) : "page" };

    if (href.indexOf("tel:") === 0) {
      track("phone_click", params);
    } else if (href.indexOf("wa.me/") !== -1) {
      track("whatsapp_click", params);
    } else if (href.indexOf("mailto:") === 0 || href.indexOf("/cdn-cgi/l/email-protection") !== -1) {
      track("email_click", params);
    } else if (href.indexOf("#contact") !== -1 || href.indexOf("treatment=") !== -1) {
      var treatment = link.getAttribute("data-treatment");
      var fromHref = (href.match(/[?&]treatment=([^&#]*)/) || [])[1];
      if (!treatment && fromHref) {
        try { treatment = decodeURIComponent(fromHref.replace(/\+/g, " ")); } catch (err) { treatment = fromHref; }
      }
      params.treatment = treatment || "none";
      track("booking_button_click", params);
    }
  });

  /* ---- pick initial language: saved → browser → en ---- */
  function initialLang() {
    var saved = localStorage.getItem("m4b-lang");
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : "en";
  }

  /* ---- build one price card (same markup as tools/render-home.js) ---- */
  function priceRow(item, locale) {
    var st = locale.strings || {};
    var card = document.createElement("a");
    card.className = "price-card";
    card.href = "?treatment=" + encodeURIComponent(item.name) + "#contact";
    card.setAttribute("data-treatment", item.name);
    card.setAttribute("aria-label", (st.orderAria || "") + " " + item.name + ", " + locale.currency(item.price));
    var add = function (parent, cls, text) {
      var el = document.createElement("span");
      el.className = cls;
      if (text != null) el.textContent = text;
      parent.appendChild(el);
      return el;
    };
    add(card, "price-name", item.name);
    add(card, "price-desc", item.desc);
    var foot = add(card, "price-foot");
    add(foot, "price-min", item.min ? item.min + " " + locale.minLabel : "");
    var buy = add(foot, "price-buy");
    add(buy, "price-val", locale.currency(item.price));
    if (st.orderCta) add(buy, "price-order", st.orderCta);
    return card;
  }

  function renderTreatmentSelect(data) {
    var sel = document.getElementById("treatmentSelect");
    if (!sel) return;
    sel.innerHTML = "";

    var placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = data.strings.fTreatment;
    sel.appendChild(placeholder);

    var groups = [
      { label: data.strings.groupFace, items: data.facial },
      { label: data.strings.groupBody, items: data.body }
    ];
    groups.forEach(function (g) {
      var grp = document.createElement("optgroup");
      grp.label = g.label;
      g.items.forEach(function (item) {
        var opt = document.createElement("option");
        opt.value = item.name;
        opt.textContent = item.name;
        grp.appendChild(opt);
      });
      sel.appendChild(grp);
    });

    sel.style.color = sel.value ? "var(--ink)" : "#9AA093";
    sel.onchange = function () {
      sel.style.color = sel.value ? "var(--ink)" : "#9AA093";
    };
  }

  function renderList(targetId, items, locale) {
    var box = document.getElementById(targetId);
    if (!box) return;
    box.textContent = "";
    items.forEach(function (item) { box.appendChild(priceRow(item, locale)); });
  }

  /* ---- apply a language across the whole page ---- */
  function applyLang(lang) {
    var data = window.CONTENT[lang];
    if (!data) return;

    // service pages ship their own copy in window.PAGE_CONTENT; it is layered
    // over the shared strings so nav, footer and cookie text stay in one place
    var s = data.strings;
    var page = window.PAGE_CONTENT && window.PAGE_CONTENT[lang];
    if (page) {
      s = {};
      Object.keys(data.strings).forEach(function (k) { s[k] = data.strings[k]; });
      Object.keys(page).forEach(function (k) { s[k] = page[k]; });
    }

    document.documentElement.lang = lang;

    // text nodes
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (s[key] != null) el.textContent = s[key];
    });

    // placeholders
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      if (s[key] != null) el.setAttribute("placeholder", s[key]);
    });

    // contact details (shared, not translated)
    var addr = document.getElementById("infoAddress");
    if (addr) addr.textContent = window.CONTENT.contact.address;

    // price lists
    renderList("faceList", data.facial, data);
    renderList("bodyList", data.body, data);

    // treatment dropdown
    renderTreatmentSelect(data);

    // active state on both switchers
    document.querySelectorAll(".lang-switch button").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    localStorage.setItem("m4b-lang", lang);
  }

  /* ---- ?treatment=voucher lands on the form with it already chosen ----
     The "order a voucher" buttons link here from the home page and from the
     voucher page, so the visitor does not have to find it in the list. */
  // "voucher" is the one symbolic name; everything else is matched on the
  // treatment's own label, which is exactly what the option values hold
  function chooseTreatment(sel, want) {
    if (!want) return false;
    var opts = sel.options;

    if (want.toLowerCase() === "voucher") {
      // the voucher is appended after both optgroups, so it is the last
      // option whose direct parent is the select itself
      for (var i = opts.length - 1; i >= 0; i--) {
        if (opts[i].parentNode === sel && opts[i].value) { sel.value = opts[i].value; return true; }
      }
      return false;
    }

    var target = want.trim().toLowerCase();
    for (var j = 0; j < opts.length; j++) {
      if (opts[j].value && opts[j].value.trim().toLowerCase() === target) {
        sel.value = opts[j].value;
        return true;
      }
    }
    return false;
  }

  function preselectTreatment(sel) {
    var raw = (location.search.match(/[?&]treatment=([^&]*)/) || [])[1];
    if (raw) {
      try { chooseTreatment(sel, decodeURIComponent(raw.replace(/\+/g, " "))); } catch (e) {}
    }

    // The form is on this page already, so handle the click here rather than
    // reloading just to read the query string back out.
    document.querySelectorAll('a[href*="treatment="]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var wanted = a.getAttribute("data-treatment") ||
                     (a.getAttribute("href").match(/treatment=([^&#]*)/) || [])[1];
        if (!wanted) return;
        if (!a.hasAttribute("data-treatment")) {
          try { wanted = decodeURIComponent(wanted.replace(/\+/g, " ")); } catch (err) {}
        }
        if (!chooseTreatment(sel, wanted)) return;   // fall back to the href
        e.preventDefault();
        sel.dispatchEvent(new Event("change"));
        document.getElementById("contact").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* ---- cookie banner + Google Consent Mode v2 ---- */
  var COOKIE_KEY = "m4b-cookies";

  function updateConsent(granted) {
    if (typeof window.gtag !== "function") return;
    window.gtag("consent", "update", {
      analytics_storage: granted ? "granted" : "denied"
    });
  }

  function initCookieBanner() {
    var banner = document.getElementById("cookieBanner");
    if (!banner) return;
    if (!localStorage.getItem(COOKIE_KEY)) banner.hidden = false;

    document.getElementById("cookieAccept").addEventListener("click", function () {
      localStorage.setItem(COOKIE_KEY, "accepted");
      updateConsent(true);
      banner.hidden = true;
    });
    document.getElementById("cookieDecline").addEventListener("click", function () {
      localStorage.setItem(COOKIE_KEY, "declined");
      updateConsent(false);
      banner.hidden = true;
    });

    // privacy page: reopen the banner so consent can be withdrawn (GDPR art. 7(3))
    var reopen = document.getElementById("cookieReopen");
    if (reopen) {
      reopen.addEventListener("click", function () { banner.hidden = false; });
    }
  }

  /* ---- wire up ---- */
  document.addEventListener("DOMContentLoaded", function () {
    // Service pages are generated one per language and carry their text baked
    // in, so applyLang must not overwrite it. They advertise the fact with
    // data-lang-fixed and switch language by navigating, not redrawing.
    var fixed = document.documentElement.getAttribute("data-lang-fixed");
    if (fixed) {
      localStorage.setItem("m4b-lang", fixed);   // carry the choice to the rest of the site

      // the dropdown is baked into the page, so give it the same placeholder
      // colouring renderTreatmentSelect() would have applied
      var baked = document.getElementById("treatmentSelect");
      if (baked) {
        var tint = function () {
          baked.style.color = baked.value ? "var(--ink)" : "#9AA093";
        };
        preselectTreatment(baked);
        tint();
        baked.addEventListener("change", tint);
      }
    } else {
      applyLang(initialLang());

      document.querySelectorAll(".lang-switch button").forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyLang(btn.getAttribute("data-lang"));
        });
      });
    }

    initCookieBanner();

    // contact form — posts to Cloudflare Pages Function (token stays server-side)
    var form = document.getElementById("bookingForm");
    if (form) {
      // Phone and e-mail are both required. The browser checks they are filled
      // and that the e-mail looks like one; we add a 9-digit minimum for the
      // phone and show the messages in the page's language (data-invalid).
      var phoneField = form.querySelector("[name=phone]");
      var emailField = form.querySelector("[name=email]");
      var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      function checkContact() {
        var digits = phoneField.value.replace(/\D/g, "").length;
        // empty counts as invalid too, so the message is ours, not the browser's
        phoneField.setCustomValidity(digits < 9 ? phoneField.getAttribute("data-invalid") : "");
        emailField.setCustomValidity(!EMAIL_RE.test(emailField.value.trim()) ? emailField.getAttribute("data-invalid") : "");
      }
      phoneField.addEventListener("input", checkContact);
      emailField.addEventListener("input", checkContact);

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        checkContact();
        if (!form.checkValidity()) { form.reportValidity(); return; }

        var submitBtn = form.querySelector(".btn-solid");
        var thanks    = document.getElementById("formThanks");
        var lang      = document.documentElement.getAttribute("data-lang-fixed") ||
                        localStorage.getItem("m4b-lang") || "en";

        function fail(reason) {
          track("booking_form_error", { failure_reason: String(reason || "unknown").slice(0, 100) });
          submitBtn.disabled = false;
          // let the visitor try again rather than stranding them on a spent token
          if (window.turnstile) window.turnstile.reset();
          var s = window.CONTENT && window.CONTENT[lang] && window.CONTENT[lang].strings;
          thanks.textContent = (s && s.formError) ||
            "Something went wrong. Please try again or call us directly.";
          thanks.hidden = false;
        }

        // Turnstile writes its token into a hidden input inside the form
        var tokenField = form.querySelector("[name=cf-turnstile-response]");

        submitBtn.disabled = true;

        fetch("/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name:      form.querySelector("[name=name]").value.trim(),
            phone:     phoneField.value.trim(),
            email:     emailField.value.trim(),
            treatment: form.querySelector("[name=treatment]").value.trim(),
            message:   form.querySelector("[name=message]").value.trim(),
            website:   form.querySelector("[name=website]").value,
            turnstile: tokenField ? tokenField.value : "",
          })
        })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data.ok) {
            // /api/inquiry confirmed Telegram accepted the request - a real lead
            var chosen = form.querySelector("[name=treatment]").value.trim();
            var lead = { lead_source: "booking_form", treatment: chosen || "none", language: lang };
            var price = treatmentPrice(chosen);
            if (price) { lead.value = price; lead.currency = "CZK"; }
            track("generate_lead", lead);
            Array.prototype.forEach.call(form.querySelectorAll(".field, .btn-solid, .cf-turnstile"), function (el) {
              el.style.display = "none";
            });
            thanks.textContent = window.CONTENT[lang].strings.formThanks;
            thanks.hidden = false;
          } else {
            fail(data.error || "rejected");
          }
        })
        .catch(function () { fail("network"); });
      });
    }
  });
})();

/* Notice bar and closed days (data/*.json, edited in /admin/): shown only
   between their dates, by the Prague calendar, even if the site was built earlier. */
(function () {
  var items = document.querySelectorAll(".site-note, .visit-closed");
  if (!items.length) return;
  var day;
  try {
    day = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Prague", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  } catch (e) { return; }
  Array.prototype.forEach.call(items, function (el) {
    el.hidden = day > el.dataset.until || (!!el.dataset.from && day < el.dataset.from);
  });
})();
