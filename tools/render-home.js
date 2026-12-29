/* ============================================================
   Homepage generator - one page per language:

     index.html        cs   (canonical, x-default)
     en/index.html     en
     ru/index.html     ru

   Text, price lists and the treatment dropdown are baked in from
   content.js, so each language is real HTML a crawler can read.
   script.js still wires the booking form and cookie banner.

   Run:  node tools/render-home.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const R = require('./render.js');

const ROOT = path.join(__dirname, '..');
const { INSTAGRAM, contactUrl, MAP_DIRECTIONS, LANGS, ORIGIN, hubUrl, homeUrl, rel, GA, LANG_LABEL, OG_LOCALE, esc, attr, voucherCard, servicesMenu, stamp, MENU_LABEL } = R;

const PHONE = '+420 721 761 411';
const PHONE_HREF = '+420721761411';
const EMAIL = 'beautymassage.prague@gmail.com';

// Which hero the homepages show. Change it and rebuild:
//   'map'     photo with dots, "What is bothering you today?" (tools/hero-map.js)
//   'winter'  the winter window; from 1 to 24 December advent-site.js links
//             its sign to the advent calendar
//   'video'   the oil video
const HERO = 'map';
const { heroMap } = require('./hero-map.js');
const ADV = require('./advent-strings.js');
const { reviewsSection } = require('./reviews.js');
const { calendarSection, popupBlock } = require('./render-advent.js');
const voucherPath = lang => lang === 'cs' ? '/masaze/darkovy-poukaz/' : `/${lang}/masaze/darkovy-poukaz/`;
// The winter scene: a white window at night with green and dark red curtains,
// a Christmas tree lit softly from behind, a hanging "choose your gift" sign
// (a real link, so it is translated and clickable) and snow falling in front.
// Drawn as inline SVG (viewBox 64 78 472 586), so it needs no image download.
const W = { x0: 132, x1: 468, y0: 132, y1: 588 };   // the glass
function windowScene() {
  const f = n => Math.round(n * 10) / 10;
  // tree: five tiers, dark against the light, with a warm rim
  let tiers = '', lights = '';
  for (let i = 0; i < 5; i++) {
    const top = 318 + i * 46, base = top + 88, hw = 34 + i * 21;
    tiers += `<path d="M300 ${top} L${300 - hw} ${base} Q300 ${base + 14} ${300 + hw} ${base} Z"/>`;
    const n = 3 + i;
    for (let k = 0; k < n; k++) {
      const t = (k + .5) / n * 2 - 1;                       // -1 .. 1 across the tier
      const x = 300 + t * hw * .82, y = base - 4 + (1 - t * t) * 9;
      lights += `<circle cx="${f(x)}" cy="${f(y)}" r="${k % 3 === 1 ? 2.2 : 2.8}"/>`;
    }
  }
  // curtain drape, mirrored for the right side
  const drape = (w, tie, mir) => {
    const X = x => mir ? 600 - x : x;
    return `M${X(132)} 132 L${X(132 + w)} 132 C${X(122 + w)} 230 ${X(96 + w * .9)} 340 ${X(tie)} 408 ` +
      `C${X(100 + w * .9)} 478 ${X(118 + w)} 548 ${X(126 + w)} 588 L${X(132)} 588 Z`;
  };
  const star = (cx, cy, R, r) => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + f(cx + Math.cos(a) * q) + ' ' + f(cy + Math.sin(a) * q);
    }
    return d + 'Z';
  };
  // a candle on the inner sill: wax, wick and a flickering flame with its halo
  const candle = (x, top, h) => `<g class="hw-candle">
              <circle class="hw-halo" cx="${x}" cy="${top - 9}" r="26" fill="url(#hwFlame)"/>
              <rect x="${x - 7}" y="${top}" width="14" height="${h}" rx="2" fill="#EFE4CC"/>
              <rect x="${x - 7}" y="${top}" width="5" height="${h}" rx="2" fill="#fff" opacity=".35"/>
              <path d="M${x} ${top} v-4" stroke="#3A2A1A" stroke-width="1.4"/>
              <path class="hw-flame" d="M${x} ${top - 18} C${x + 5} ${top - 11} ${x + 4} ${top - 4} ${x} ${top - 3} C${x - 4} ${top - 4} ${x - 5} ${top - 11} ${x} ${top - 18}Z" fill="#FFD27A"/>
            </g>`;
  return `<svg class="hw-svg" viewBox="64 78 472 586" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="hwWall" cx="50%" cy="46%" r="62%"><stop offset="0" stop-color="#1F3D2E"/><stop offset="1" stop-color="#11241B"/></radialGradient>
            <linearGradient id="hwRoom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26180F"/><stop offset="1" stop-color="#120B07"/></linearGradient>
            <radialGradient id="hwGlow" cx="300" cy="470" r="230" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#FFC77A" stop-opacity=".78"/><stop offset=".38" stop-color="#E39550" stop-opacity=".3"/><stop offset="1" stop-color="#E39550" stop-opacity="0"/></radialGradient>
            <linearGradient id="hwGreen" x1="0" y1="0" x2=".16" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="#173F2B"/><stop offset=".4" stop-color="#2B6446"/><stop offset=".75" stop-color="#123323"/><stop offset="1" stop-color="#173F2B"/></linearGradient>
            <linearGradient id="hwRed" x1="0" y1="0" x2=".16" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="#5A1515"/><stop offset=".4" stop-color="#8E2A2A"/><stop offset=".75" stop-color="#461010"/><stop offset="1" stop-color="#5A1515"/></linearGradient>
            <linearGradient id="hwFrost" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".42"/></linearGradient>
            <radialGradient id="hwFlame" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset=".5" stop-color="#FFB45C" stop-opacity=".35"/><stop offset="1" stop-color="#FFB45C" stop-opacity="0"/></radialGradient>
            <filter id="hwBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>
            <filter id="hwShadow" x="-10%" y="-10%" width="120%" height="125%"><feGaussianBlur stdDeviation="10"/></filter>
            <clipPath id="hwGlass"><rect x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}"/></clipPath>
          </defs>
          <rect x="64" y="78" width="472" height="586" fill="url(#hwWall)"/>
          <rect x="112" y="118" width="392" height="520" rx="6" fill="#000" opacity=".45" filter="url(#hwShadow)"/>
          <rect x="104" y="104" width="392" height="512" rx="5" fill="#F4F1EA"/>
          <g clip-path="url(#hwGlass)">
            <rect x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}" fill="url(#hwRoom)"/>
            <rect class="hw-glow" x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}" fill="url(#hwGlow)"/>
            <g fill="#0B2116" stroke="#F2B66C" stroke-opacity=".38" stroke-width="1.6" stroke-linejoin="round">${tiers}</g>
            <rect x="291" y="574" width="18" height="20" fill="#0A1A11"/>
            <g class="hw-lights" fill="#FFD98F" filter="url(#hwBlur)">${lights}</g>
            <g fill="#FFF1C9">${lights.replace(/r="2\.8"/g, 'r="1.3"').replace(/r="2\.2"/g, 'r="1"')}</g>
            <path d="${star(300, 312, 13, 5.5)}" fill="#E9C46A" filter="url(#hwBlur)"/>
            <path d="${star(300, 312, 11, 4.6)}" fill="#F6DC8E"/>
            <g class="hw-cur hw-cur-l">
              <path d="${drape(118, 184, false)}" fill="url(#hwRed)"/>
              <path d="${drape(96, 168, false)}" fill="url(#hwGreen)"/>
              <rect x="150" y="400" width="26" height="12" rx="6" fill="#C9A256"/>
            </g>
            <g class="hw-cur hw-cur-r">
              <path d="${drape(118, 184, true)}" fill="url(#hwRed)"/>
              <path d="${drape(96, 168, true)}" fill="url(#hwGreen)"/>
              <rect x="424" y="400" width="26" height="12" rx="6" fill="#C9A256"/>
            </g>
            <path d="M132 132H468V156Q412 198 356 160Q300 202 244 160Q188 198 132 156Z" fill="url(#hwRed)"/>
            <path d="M132 156Q188 198 244 160Q300 202 356 160Q412 198 468 156" fill="none" stroke="#C9A256" stroke-width="2.5"/>
            <rect x="${W.x0}" y="540" width="${W.x1 - W.x0}" height="48" fill="url(#hwFrost)" opacity=".7"/>
            ${candle(196, 552, 36)}
            ${candle(404, 552, 36)}
            ${candle(222, 566, 22)}
            <path d="M132 132H262L132 336Z" fill="#fff" opacity=".05"/>
            <path d="M300 132H330L132 448V400Z" fill="#fff" opacity=".035"/>
          </g>
          <g fill="#F4F1EA">
            <rect x="294" y="${W.y0}" width="12" height="${W.y1 - W.y0}"/>
            <rect x="${W.x0}" y="280" width="${W.x1 - W.x0}" height="12"/>
            <rect x="${W.x0}" y="432" width="${W.x1 - W.x0}" height="12"/>
          </g>
          <rect x="${W.x0}" y="${W.y0}" width="${W.x1 - W.x0}" height="${W.y1 - W.y0}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2"/>
          <path d="M96 110C114 94 140 100 160 95C188 88 214 98 242 93C272 87 300 97 330 92C362 87 390 98 420 93C450 88 478 96 504 110Z" fill="#fff"/>
          <rect x="84" y="612" width="432" height="22" rx="3" fill="#E6E0D4"/>
          <rect x="84" y="630" width="432" height="5" fill="#000" opacity=".2"/>
          <path d="M76 615C96 596 136 600 168 598C214 592 258 603 300 596C348 590 396 601 436 597C470 594 502 600 524 615Z" fill="#fff"/>
          <g stroke="#C9A256" stroke-width="1.6"><path d="M228 108V164M372 108V164"/></g>
          <g fill="#C9A256"><circle cx="228" cy="108" r="3"/><circle cx="372" cy="108" r="3"/></g>
        </svg>`;
}

// snow in front: fixed pseudo-random flakes, so every build is the same
function snow() {
  let seed = 7, out = '';
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 42; i++) {
    const big = i % 6 === 0;
    const size = big ? 14 + rnd() * 10 : 3 + rnd() * 5;
    out += `<i class="hw-flake${big ? ' is-star' : ''}" style="--x:${(rnd() * 100).toFixed(1)}%;--y:${(rnd() * 100).toFixed(1)}%;` +
      `--s:${size.toFixed(1)}px;--d:${(9 + rnd() * 10).toFixed(1)}s;--l:-${(rnd() * 18).toFixed(1)}s;` +
      `--o:${(.45 + rnd() * .5).toFixed(2)};--w:${((rnd() - .5) * 60).toFixed(0)}px"></i>`;
  }
  return out;
}

function heroMedia(lang, up) {
  if (HERO === 'video') {
    return `      <div class="hero-img">
        <video src="${up}oil-miracle.mp4" autoplay muted loop playsinline></video>
      </div>`;
  }
  const a = ADV[lang];
  return `      <div class="hero-img hero-winter">
        <div class="hw-scene">
          ${windowScene()}
          <a class="hw-sign" id="heroSeason" href="#contact">
            <span class="hw-sign-title">${esc(a.heroSign)}</span>
            <span class="hw-sign-sub" hidden>${esc(a.heroSignSub)}</span>
          </a>
        </div>
        <div class="hw-snow" aria-hidden="true">${snow()}</div>
      </div>`;
}

const CONTENT = {};
{
  const w = {};
  new Function('window', fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8'))(w);
  Object.assign(CONTENT, w.CONTENT);
}

const META = {
  cs: {
    title: 'Masáže Praha 4 - profesionální masáže obličeje a těla | Massage 4 Beauty',
    desc: 'Profesionální masáže obličeje a těla Praha 4 - Nusle. Klasické, relaxační, liftingové, bukální, myofasciální a lymfatické masáže. Více než 10 let zkušeností, individuální přístup a profesionální péče.'
  },
  en: {
    title: 'Massage Prague 4 - facial and body massage | Massage 4 Beauty',
    desc: 'Massage in Prague 4 (Praha 4, Nusle). Facial massage, lymphatic drainage, deep tissue, back and relaxing massage. Price list and online booking.'
  },
  ru: {
    title: 'Массаж Прага 4 - массаж лица и тела | Massage 4 Beauty',
    desc: 'Массаж в Праге 4 (Нусле). Массаж лица, лимфодренажный массаж, массаж спины и расслабляющий массаж. Прайс-лист и запись онлайн.'
  }
};

// Turnstile: Cloudflare's CAPTCHA. No cookies and no cross-site tracking, so
// unlike reCAPTCHA it needs no consent and can run for every visitor.
//
// Site Key for the beautymassage.cz widget (public by design). Its Secret Key
// must be set as TURNSTILE_SECRET wherever functions/api/inquiry.js runs, and
// both must come from the same widget or every submission is rejected.
const TURNSTILE_SITE_KEY = '0x4AAAAAAE17s4jikfB9lNDQ';

const upTo = lang => (lang === 'cs' ? '' : '../');
const voucherPageUrl = lang => (lang === 'cs'
  ? ORIGIN + '/masaze/darkovy-poukaz/'
  : ORIGIN + '/' + lang + '/masaze/darkovy-poukaz/');

function homeLangSwitch(lang, extraClass) {
  const links = LANGS.map(l => {
    const href = rel(homeUrl(l));
    return l === lang
      ? `        <a href="${href}" class="active" aria-current="true" hreflang="${l}">${LANG_LABEL[l]}</a>`
      : `        <a href="${href}" hreflang="${l}">${LANG_LABEL[l]}</a>`;
  }).join('\n');
  return `      <div class="lang-switch${extraClass ? ' ' + extraClass : ''}" role="group" aria-label="Language">\n${links}\n      </div>`;
}

/* price cards: the whole card is a link that opens the booking form with this
   treatment already chosen (script.js handles a[href*="treatment="]) */
function priceRows(items, data) {
  const s = data.strings;
  return items.map(it => `          <a class="price-card" href="?treatment=${encodeURIComponent(it.name)}#contact"
             data-treatment="${attr(it.name)}"
             aria-label="${attr(s.orderAria + ' ' + it.name + ', ' + data.currency(it.price))}">
            <span class="price-name">${esc(it.name)}</span>
            <span class="price-desc">${esc(it.desc)}</span>
            <span class="price-foot">
              <span class="price-min">${it.min ? `${it.min} ${esc(data.minLabel)}` : ''}</span>
              <span class="price-buy">
                <span class="price-val">${esc(data.currency(it.price))}</span>
                <span class="price-order">${esc(s.orderCta)}</span>
              </span>
            </span>
          </a>`).join('\n');
}

function treatmentOptions(data) {
  const s = data.strings;
  const group = (label, items) => `            <optgroup label="${attr(label)}">
${items.map(i => `              <option value="${attr(i.name)}">${esc(i.name)}</option>`).join('\n')}
            </optgroup>`;
  return `            <option value="">${esc(s.fTreatment)}</option>
${group(s.groupFace, data.facial)}
${group(s.groupBody, data.body)}
            <option value="${attr(s.fVoucherOption)}">${esc(s.fVoucherOption)}</option>`;
}

function renderHome(lang) {
  const data = CONTENT[lang];
  const s = data.strings;
  const m = META[lang];
  const up = upTo(lang);
  const url = homeUrl(lang);
  const hub = rel(hubUrl(lang));

  const alternates = LANGS.map(l =>
    `  <link rel="alternate" hreflang="${l}" href="${homeUrl(l)}" />`).join('\n') +
    `\n  <link rel="alternate" hreflang="x-default" href="${homeUrl('cs')}" />`;

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [{
      '@type': 'HealthAndBeautyBusiness',
      '@id': ORIGIN + '/#business',
      name: 'Massage 4 Beauty',
      description: m.desc,
      inLanguage: lang,
      url,
      image: ORIGIN + '/assets/signature.png',
      telephone: PHONE_HREF,
      email: EMAIL,
      priceRange: '250–1 600 CZK',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Děkanská vinice I 819/16',
        addressLocality: 'Praha 4',
        postalCode: '14000',
        addressCountry: 'CZ'
      },
      areaServed: [
        { '@type': 'City', name: 'Praha' },
        { '@type': 'Place', name: 'Praha 4' },
        { '@type': 'Place', name: 'Nusle' },
        { '@type': 'Place', name: 'Pankrác' },
        { '@type': 'Place', name: 'Vyšehrad' }
      ],
      founder: { '@type': 'Person', name: 'Liudmyla Yemelianova' },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '20:00' },
        { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '10:00', closes: '17:00' }
      ],
      hasMap: 'https://maps.google.com/maps?cid=10992356462659792327',
      sameAs: ['https://maps.google.com/maps?cid=10992356462659792327', INSTAGRAM]
    }]
  };
  const ldBlock = '  <script type="application/ld+json">\n  ' +
    JSON.stringify(ld, null, 2).split('\n').join('\n  ') + '\n  </script>';

  return `<!DOCTYPE html>
<html lang="${lang}" data-lang-fixed="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="business-profile-verification" content="-v3nuVxgz4CAu1SeFJE6SNbXm0fCmqq79h1OjQRIQ2E">

${GA}

  <title>${esc(m.title)}</title>
  <meta name="description" content="${attr(m.desc)}" />
  <link rel="canonical" href="${url}" />
${alternates}

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="${OG_LOCALE[lang]}" />
  <meta property="og:site_name" content="Massage 4 Beauty" />
  <meta property="og:title" content="${attr(m.title)}" />
  <meta property="og:description" content="${attr(m.desc)}" />
  <meta property="og:url" content="${url}" />

  <!-- Favicon: the green 'L.' circle mark -->
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="${up}assets/favicon-32.png" />
  <link rel="apple-touch-icon" href="${up}assets/apple-touch-icon.png" />
  <link rel="manifest" href="${up}site.webmanifest" />

  <!-- Fonts -->
  <link rel="stylesheet" href="${up}fonts.css" />

  <link rel="stylesheet" href="${up}styles.css" />
  <link rel="stylesheet" href="${up}advent.css" />${HERO === 'map' ? `
  <link rel="stylesheet" href="${up}hero.css" />` : ''}

${ldBlock}
</head>
<body>

  <!-- ============ HEADER ============ -->
  <header class="site-header" id="top">
    <a href="${rel(url)}" class="brand" aria-label="Massage 4 Beauty">
      <img src="${up}assets/logo.png" alt="Massage 4 Beauty" width="661" height="220" />
    </a>

    <nav class="main-nav" id="main-nav" aria-label="Main">
      <a href="#top">${esc(s.crumbHome)}</a>
${servicesMenu(lang)}
      <a href="#prices">${esc(s.navPrices)}</a>
      <a href="#about">${esc(s.navAbout)}</a>
      <a href="/blog/">${lang === 'ru' ? 'Блог' : 'Blog'}</a>
      <a href="#contact">${esc(s.navContact)}</a>
    </nav>

    <div class="header-right">
${homeLangSwitch(lang)}
      <span class="v-line" aria-hidden="true"></span>
      <a href="tel:${PHONE_HREF}" class="header-phone">${PHONE}</a>
      <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${MENU_LABEL[lang]}"><span></span><span></span><span></span></button>
    </div>
  </header>

  <main>

${HERO === 'map' ? heroMap(lang, up, CONTENT, esc, attr) : `    <!-- ============ HERO ============ -->
    <section class="hero">
      <div class="hero-text">
        <p class="eyebrow">${esc(s.heroEyebrow)}</p>
        <h1>${esc(s.heroH1)}</h1>
        <p class="hero-sub">${esc(s.heroSub)}</p>
        <p class="first-offer"><span class="first-offer-pct">−10 %</span><span>${esc(s.firstVisit)}</span></p>
        <div class="cta-row">
          <a href="#contact" class="btn-solid">${esc(s.ctaBook)}</a>
          <a href="#prices" class="link-underline">${esc(s.ctaPrices)}</a>
        </div>
      </div>
${heroMedia(lang, up)}
    </section>`}

    <!-- ============ ABOUT ============ -->
    <section class="about" id="about">
      <div class="about-photo">
        <span class="about-frame" aria-hidden="true"></span>
        <img src="${up}assets/ludmila-portrait.png" alt="${attr(s.aboutName)}" />
      </div>
      <div class="about-text">
        <p class="eyebrow">${esc(s.aboutEyebrow)}</p>
        <h2>${esc(s.aboutName)}</h2>
        <p class="about-welcome">${esc(s.aboutWelcome)}</p>
        <p>${esc(s.aboutP1)}</p>
        <p>${esc(s.aboutP2)}</p>
        <p>${esc(s.aboutP3)}</p>
        <img src="${up}assets/signature.svg" alt="" class="about-sig" width="714" height="213" />
        <p class="caption">${esc(s.aboutCaption)}</p>
      </div>
    </section>

${calendarSection(lang, up, true)}

    <!-- ============ PRICE LIST ============ -->
    <section class="prices" id="prices">
      <div class="prices-head">
        <p class="eyebrow">${esc(s.pricesEyebrow)}</p>
        <h2>${esc(s.pricesH2)}</h2>
        <p class="prices-hub-link"><a href="${hub}">${esc(s.pricesHubLink)}</a></p>
      </div>
      <div class="prices-grid">
        <div class="price-col">
          <div class="group-head"><span>${esc(s.groupFace)}</span><span class="group-rule"></span></div>
          <div class="price-cards" id="faceList">
${priceRows(data.facial, data)}
          </div>
        </div>
        <div class="price-col">
          <div class="group-head"><span>${esc(s.groupBody)}</span><span class="group-rule"></span></div>
          <div class="price-cards" id="bodyList">
${priceRows(data.body, data)}
          </div>
        </div>
      </div>
    </section>

${reviewsSection(lang, esc, attr)}

    <!-- ============ GIFT VOUCHER ============ -->
    <section class="voucher-band" id="poukaz">
      <div class="voucher-band-text">
        <p class="eyebrow">${esc(s.voucherEyebrow)}</p>
        <h2>${esc(s.voucherHomeH2)}</h2>
        <p>${esc(s.voucherHomeText)}</p>
        <div class="voucher-actions">
          <a href="?treatment=voucher#contact" class="btn-solid">${esc(s.voucherCta)}</a>
          <a href="${rel(voucherPageUrl(lang))}" class="link-underline">${esc(s.voucherMore)}</a>
        </div>
      </div>
      <div class="voucher-band-card">
${voucherCard(lang)}
      </div>
    </section>

    <!-- ============ CONTACT ============ -->
    <section class="contact" id="contact">
      <div class="contact-info">
        <p class="eyebrow">${esc(s.contactEyebrow)}</p>
        <h2>${esc(s.contactH2)}</h2>
        <p class="contact-sub">${esc(s.contactSub)}</p>
        <p class="first-offer first-offer--contact"><span class="first-offer-pct">−10 %</span><span>${esc(s.firstVisit)}</span></p>

        <div class="info-block">
          <p class="info-label">${esc(s.lblAddress)}</p>
          <p class="info-value" id="infoAddress">${esc(CONTENT.contact.address)}</p>
        </div>
        <div class="info-block">
          <p class="info-label">${esc(s.lblPhone)}</p>
          <a class="info-value" href="tel:${PHONE_HREF}">${PHONE}</a>
        </div>
        <div class="info-block">
          <p class="info-label">${esc(s.lblEmail)}</p>
          <a class="info-value" href="mailto:${EMAIL}">${EMAIL}</a>
        </div>
        <div class="info-block">
          <p class="info-label">Instagram</p>
          <a class="info-value" href="${INSTAGRAM}" target="_blank" rel="noopener">@massage4beauty_studio</a>
        </div>
        <div class="info-block">
          <p class="info-label">${esc(s.visitHoursLbl)}</p>
          <p class="info-value">${esc(s.visitHours)}</p>
        </div>
        <div class="visit-actions">
          <a href="${attr(MAP_DIRECTIONS)}" class="btn-solid" target="_blank" rel="noopener">${esc(s.visitNav)}</a>
          <a href="${rel(contactUrl(lang))}" class="visit-more">${esc(s.visitMore)}</a>
        </div>
      </div>

      <form class="form-card" id="bookingForm" novalidate>
        <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none" />
        <input class="field" type="text" name="name" placeholder="${attr(s.fName)}" required />
        <input class="field" type="tel" name="phone" placeholder="${attr(s.fPhone)}" autocomplete="tel" inputmode="tel"
               data-invalid="${attr(s.fPhoneInvalid)}" required />
        <input class="field" type="email" name="email" placeholder="${attr(s.fEmail)}" autocomplete="email"
               data-invalid="${attr(s.fEmailInvalid)}" required />
        <select class="field" name="treatment" id="treatmentSelect">
${treatmentOptions(data)}
        </select>
        <textarea class="field" name="message" rows="4" placeholder="${attr(s.fMessage)}"></textarea>
        <div class="cf-turnstile" data-sitekey="${TURNSTILE_SITE_KEY}" data-language="${lang}" data-theme="light"></div>
        <button type="submit" class="btn-solid">${esc(s.fSend)}</button>
        <p class="form-thanks" id="formThanks" hidden></p>
      </form>
    </section>
  </main>

${popupBlock(lang, up)}

  <!-- ============ FOOTER ============ -->
  <footer class="site-footer">
    <div class="footer-brand">
      <img src="${up}assets/logo-light.png" alt="Massage 4 Beauty" width="661" height="220" loading="lazy" />
      <p class="footer-copy">${esc(s.footerCopy)}</p>
      <p class="footer-credit">Website developed by <a href="https://imarket2web.com" target="_blank" rel="noopener">imarket2web</a></p>
    </div>
    <div class="footer-right">
      <a href="#top">${esc(s.crumbHome)}</a>
      <a href="${hub}">${esc(s.navServices)}</a>
      <a href="#prices">${esc(s.navPrices)}</a>
      <a href="/blog/">${lang === 'ru' ? 'Блог' : 'Blog'}</a>
      <a href="#contact">${esc(s.navContact)}</a>
      <a href="${rel(contactUrl(lang))}">${esc(s.visitMore)}</a>
      <a href="${up}privacy">${esc(s.privacyLink)}</a>
      <a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a>
${homeLangSwitch(lang, 'footer-lang')}
    </div>
  </footer>

  <!-- ============ COOKIE BANNER ============ -->
  <div class="cookie-banner" id="cookieBanner" hidden>
    <p class="cookie-text">${esc(s.cookieText)}</p>
    <div class="cookie-actions">
      <a href="${up}privacy" class="cookie-link">${esc(s.cookieMore)}</a>
      <button type="button" class="cookie-btn cookie-btn--decline" id="cookieDecline">${esc(s.cookieDecline)}</button>
      <button type="button" class="cookie-btn cookie-btn--accept" id="cookieAccept">${esc(s.cookieAccept)}</button>
    </div>
  </div>

  <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
  <script src="${up}content.js"></script>
  <!-- ============ WHATSAPP ============ -->
  <a class="wa-float" href="https://wa.me/420721761411" target="_blank" rel="noopener" aria-label="WhatsApp">
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3zm0 23.67c-2 0-3.95-.54-5.65-1.55l-.4-.24-3.97 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.6 4.77 10.6 10.63 0 5.87-4.75 10.67-10.6 10.67zm5.83-7.97c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.6 9.6 0 0 1-1.78-2.2c-.19-.32-.02-.5.14-.65.14-.15.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.3.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.46.2 2 .12.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z"/></svg>
  </a>

  <script src="${up}advent-site.js" defer></script>
  <script src="${up}script.js"></script>${HERO === 'map' ? `
  <script src="${up}hero.js"></script>` : ''}
  <script src="${up}advent.js"></script>
</body>
</html>
`;
}

for (const lang of LANGS) {
  const file = lang === 'cs'
    ? path.join(ROOT, 'index.html')
    : path.join(ROOT, lang, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, stamp(renderHome(lang)), 'utf8');
  console.log('  wrote  ' + (lang === 'cs' ? 'index.html' : lang + '/index.html'));
}
console.log('\n' + LANGS.length + ' homepages.');
