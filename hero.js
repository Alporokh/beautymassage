/* Homepage hero: photo with dots (markup: tools/hero-map.js, styles: hero.css).
   Choosing "tight jaw" turns the head to the side with a short video; any
   other face point turns it back. The turned photo, the videos and the body
   photo load only when the visitor first reaches for the hero. */
(function () {
  "use strict";
  var map = document.getElementById("heroMap");
  if (!map) return;
  var data = JSON.parse(document.getElementById("heroMapData").textContent);
  var $ = function (s) { return map.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(map.querySelectorAll(s)); };
  var photo = $(".hm-turned"), go = $(".hm-go"), back = $(".hm-back");
  var say = $(".hm-say"), book = $(".hm-ans .btn-solid"), pins = $('.hm-pins[data-for="face"]');
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var view = "face", turned = false, loaded = false;
  var chosen = { face: data.face.first, body: data.body.first };

  function load() {
    if (loaded) return;
    loaded = true;
    all("[data-src]").forEach(function (el) {
      if (el.tagName === "VIDEO") {
        if (calm.matches) return;
        el.preload = "auto";
      }
      el.src = el.getAttribute("data-src");
    });
  }

  // put the dots where the face is now, and show them
  function land() {
    all('.hm-pins[data-for="face"] .hm-pin').forEach(function (pin) {
      var p = data.face.items[+pin.getAttribute("data-i")], at = turned ? p.turned : p.at;
      pin.style.left = at[0] + "%";
      pin.style.top = at[1] + "%";
    });
    pins.classList.remove("is-moving");
  }

  // no movement: straight to the right photo
  function still() {
    land();
    [go, back].forEach(function (v) { v.pause(); v.classList.remove("is-on"); });
    photo.classList.toggle("is-on", turned);
  }

  function turn(on) {
    if (on === turned) return;
    turned = on;
    var a = on ? go : back, b = on ? back : go;
    if (calm.matches || !a.src) return still();
    pins.classList.add("is-moving");
    // changed their mind halfway: carry on from the same position of the head
    var midway = b.classList.contains("is-on") && !b.ended;
    a.currentTime = midway && a.duration ? Math.max(0, a.duration - b.currentTime) : 0;
    var show = function () {
      if (turned !== on || a.ended) return;
      a.classList.add("is-on");
      b.pause();
      b.classList.remove("is-on");
      photo.classList.remove("is-on");
    };
    var p = a.play();
    if (!p) return still();
    p.then(function () {
      if (a.requestVideoFrameCallback) a.requestVideoFrameCallback(show); else show();
    }).catch(function () { if (turned === on) still(); });
  }
  go.addEventListener("ended", function () {
    if (turned) still();
  });
  back.addEventListener("ended", function () {
    if (!turned) still();
  });
  // a video that cannot load must not leave the dots hidden
  [go, back].forEach(function (v) { v.addEventListener("error", function () { if (v.src) still(); }); });

  function pick(i) {
    var p = data[view].items[i];
    chosen[view] = i;
    if (view === "face") turn(i === data.face.jaw);
    all('[data-for="' + view + '"] [data-i]').forEach(function (b) {
      b.setAttribute("aria-pressed", String(+b.getAttribute("data-i") === i));
    });
    $(".hm-ans h3").textContent = p.title;
    $(".hm-meta").textContent = p.meta;
    $(".hm-text").textContent = p.text;
    book.href = "?treatment=" + encodeURIComponent(p.value) + "#contact";
    book.setAttribute("data-treatment", p.value);
    say.classList.remove("is-new");
    void say.offsetWidth;
    say.classList.add("is-new");
  }

  ["pointerover", "pointerdown", "focusin"].forEach(function (ev) {
    map.addEventListener(ev, load, { passive: true });
  });
  map.addEventListener("click", function (e) {
    var tab = e.target.closest(".hm-tabs [data-view]"), dot = e.target.closest("[data-i]");
    if (!tab && !dot) return;
    load();
    if (dot) return pick(+dot.getAttribute("data-i"));
    var next = tab.getAttribute("data-view");
    if (next === view) return;
    view = next;
    map.setAttribute("data-view", view);
    all(".hm-tabs button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-view") === view));
    });
    if (view === "face") { turned = chosen.face === data.face.jaw; }
    still();
    pick(chosen[view]);
  });
})();
