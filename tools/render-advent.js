/* ============================================================
   Advent calendar page - one page per language:

     adventni-kalendar/index.html        cs   (canonical, x-default)
     en/adventni-kalendar/index.html     en
     ru/adventni-kalendar/index.html     ru

   The page ships 24 closed doors and no offers. advent.js asks
   /api/advent for today's door and the past ones (Prague date on the
   server), so a visitor can't read a future offer from the page source.
   After 24 December the same URL shows "see you next Advent".

   Run:  node tools/render-advent.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const R = require('./render.js');
const T = require('./advent-strings.js');

const ROOT = path.join(__dirname, '..');
const { INSTAGRAM, LANGS, ORIGIN, hubUrl, homeUrl, rel, shared, GA, LANG_LABEL, OG_LOCALE, esc, attr,
        servicesMenu, stamp, MENU_LABEL } = R;

const PHONE = R.CONTACT.phone;
const PHONE_HREF = R.CONTACT.phoneHref;
// Same widget as the booking form; the secret is TURNSTILE_SECRET on Cloudflare.
const TURNSTILE_SITE_KEY = '0x4AAAAAAE17s4jikfB9lNDQ';

const adventUrl = lang => lang === 'cs' ? `${ORIGIN}/adventni-kalendar/` : `${ORIGIN}/${lang}/adventni-kalendar/`;
const voucherUrl = lang => lang === 'cs' ? `${ORIGIN}/masaze/darkovy-poukaz/` : `${ORIGIN}/${lang}/masaze/darkovy-poukaz/`;

function langSwitch(lang, extraClass) {
  const links = LANGS.map(l => {
    const href = rel(adventUrl(l));
    return l === lang
      ? `        <a href="${href}" class="active" aria-current="true" hreflang="${l}">${LANG_LABEL[l]}</a>`
      : `        <a href="${href}" hreflang="${l}">${LANG_LABEL[l]}</a>`;
  }).join('\n');
  return `      <div class="lang-switch${extraClass ? ' ' + extraClass : ''}" role="group" aria-label="Language">\n${links}\n      </div>`;
}

// Strings advent.js needs in the browser (the popup, the door labels).
const CLIENT_KEYS = ['doorToday', 'doorPast', 'doorFuture', 'ended', 'notYet', 'loadError', 'popToday',
  'popNote', 'anyTreatment', 'codeLbl', 'codeHint', 'fName', 'fPhone', 'fEmail', 'consent', 'privacy',
  'submit', 'sending', 'errFields', 'errConsent', 'errCaptcha', 'errClosed', 'errSend', 'doneH', 'doneText',
  'doneCall', 'doneExisting', 'close'];

function doors() {
  return Array.from({ length: 24 }, (_, i) => {
    const d = i + 1;
    return `          <button type="button" class="adv-door is-future" data-d="${d}" aria-disabled="true"><span class="adv-in"></span><span class="adv-lid"><span class="adv-num">${d}</span></span></button>`;
  }).join('\n');
}

// The calendar block. On its own page it carries the h1 and the breadcrumb;
// embedded on the home page (embed = true) it starts hidden and advent.js
// shows it only from 1 to 24 December.
function calendarSection(lang, up, embed) {
  const t = T[lang], sh = shared[lang];
  const home = rel(homeUrl(lang));
  const H = embed ? 'h2' : 'h1';
  const crumb = embed ? '' : `
        <nav class="breadcrumb adv-crumb" aria-label="Breadcrumb">
          <a href="${home}">${esc(sh.crumbHome)}</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">${esc(t.crumb)}</span>
        </nav>
`;
  const more = embed ? `
          <p class="adv-more"><a href="${rel(adventUrl(lang))}">${esc(t.rulesLink)}</a></p>` : '';
  return `    <!-- ============ ADVENT CALENDAR ============ -->
    <section class="adv-hero${embed ? ' adv-embed' : ''}" id="advent" data-lang="${lang}"${embed ? ' data-embed="1" hidden' : ''}>
      <div class="adv-snow" aria-hidden="true"></div>
      <div class="adv-wrap">${crumb}
        <div class="adv-top">
          <div>
            <p class="adv-kicker">${esc(t.kicker)}</p>
            <${H} class="adv-title">${esc(t.h1)}</${H}>
            <p class="adv-intro">${esc(t.intro)}</p>
          </div>
          <button type="button" class="adv-btn is-pending" id="advOpenToday" aria-hidden="true" tabindex="-1">${esc(t.openToday)}</button>
        </div>

        <div class="adv-live" id="advLive">
          <div class="adv-box">
            <svg class="adv-garland" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <defs><radialGradient id="advBauble" cx="35%" cy="35%"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient></defs>
              <path d="M0 18 Q250 62 500 18 Q750 62 1000 18" fill="none" stroke="#2C5440" stroke-width="16" stroke-linecap="round"/>
              <path d="M0 18 Q250 62 500 18 Q750 62 1000 18" fill="none" stroke="#3F6B50" stroke-width="7" stroke-dasharray="3 9" stroke-linecap="round"/>
              <g class="adv-baubles"></g>
            </svg>
            <div class="adv-cal" id="advCal" role="group" aria-label="${attr(t.calLabel)}">
${doors()}
            </div>
          </div>
          <p class="adv-legend">${esc(t.legend)}</p>
          <p class="adv-status" id="advStatus" role="status" aria-live="polite">${esc(t.loading)}</p>
          <noscript><p class="adv-status">${esc(t.noscript)}</p></noscript>${more}
        </div>

        <div class="adv-after" id="advAfter" hidden>
          <h2>${esc(t.afterH)}</h2>
          <p>${esc(t.afterText)}</p>
          <a class="adv-btn" href="${rel(voucherUrl(lang))}">${esc(t.afterCta)}</a>
        </div>

        <div class="adv-after" id="advBefore" hidden>
          <h2>${esc(t.beforeH)}</h2>
          <p>${esc(t.beforeText)}</p>
        </div>
      </div>
    </section>`;
}

// The popup, the toast and the strings advent.js reads. `up` leads to the site root.
function popupBlock(lang, up) {
  const t = T[lang];
  const clientStrings = {};
  CLIENT_KEYS.forEach(k => { clientStrings[k] = t[k]; });
  clientStrings.privacyHref = up + 'privacy';
  clientStrings.siteKey = TURNSTILE_SITE_KEY;
  return `  <!-- ============ ADVENT POPUP ============ -->
  <div class="adv-ov" id="advOv" hidden>
    <div class="adv-pop" id="advPop" role="dialog" aria-modal="true" aria-labelledby="advPopT" tabindex="-1"></div>
  </div>
  <div class="adv-toast" id="advToast" role="status" aria-live="polite" hidden></div>
  <script type="application/json" id="advStrings">${JSON.stringify(clientStrings).replace(/</g, '\\u003c')}</script>`;
}

function renderAdvent(lang) {
  const sh = shared[lang];
  const t = T[lang];
  const up = lang === 'cs' ? '../' : '../../';
  const home = rel(homeUrl(lang));
  const hub = rel(hubUrl(lang));
  const url = adventUrl(lang);

  const alternates = LANGS.map(l =>
    `  <link rel="alternate" hreflang="${l}" href="${adventUrl(l)}" />`).join('\n') +
    `\n  <link rel="alternate" hreflang="x-default" href="${adventUrl('cs')}" />`;

  const graph = [
    { '@type': 'WebPage', '@id': url + '#page', url, name: t.h1, description: t.desc, inLanguage: lang,
      about: { '@id': ORIGIN + '/#business' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: sh.crumbHome, item: homeUrl(lang) },
      { '@type': 'ListItem', position: 2, name: t.crumb }
    ] }
  ];
  const ld = '  <script type="application/ld+json">\n  ' +
    JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)
      .split('\n').join('\n  ') + '\n  </script>';

  return `<!DOCTYPE html>
<html lang="${lang}" data-lang-fixed="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />

${GA}

  <title>${esc(t.title)}</title>
  <meta name="description" content="${attr(t.desc)}" />
  <link rel="canonical" href="${url}" />
${alternates}

  <meta property="og:type" content="website" />
  <meta property="og:locale" content="${OG_LOCALE[lang]}" />
  <meta property="og:site_name" content="Massage 4 Beauty" />
  <meta property="og:title" content="${attr(t.title)}" />
  <meta property="og:description" content="${attr(t.desc)}" />
  <meta property="og:url" content="${url}" />

  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="${up}assets/favicon-32.png" />
  <link rel="apple-touch-icon" href="${up}assets/apple-touch-icon.png" />
  <link rel="manifest" href="${up}site.webmanifest" />

  <link rel="preload" href="${up}assets/fonts/cormorant-garamond-normal-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="${up}assets/fonts/jost-normal-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="${up}fonts.css" />

  <link rel="stylesheet" href="${up}styles.css" />

  <link rel="stylesheet" href="${up}advent.css" />

${ld}
</head>
<body class="advent-page">

  <!-- ============ HEADER ============ -->
  <header class="site-header" id="top">
    <a href="${home}" class="brand" aria-label="Massage 4 Beauty">
      <img src="${up}assets/logo.png" alt="Massage 4 Beauty" width="661" height="220" />
    </a>
    <nav class="main-nav" id="main-nav" aria-label="Main">
      <a href="${home}">${esc(sh.crumbHome)}</a>
${servicesMenu(lang)}
      <a href="${home}#prices">${esc(sh.navPrices)}</a>
      <a href="${home}#about">${esc(sh.navAbout)}</a>
      <a href="/blog/">${lang === 'ru' ? 'Блог' : 'Blog'}</a>
      <a href="${home}#contact">${esc(sh.navContact)}</a>
    </nav>
    <div class="header-right">
${langSwitch(lang)}
      <span class="v-line" aria-hidden="true"></span>
      <a href="tel:${PHONE_HREF}" class="header-phone">${PHONE}</a>
      <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${MENU_LABEL[lang]}"><span></span><span></span><span></span></button>
    </div>
  </header>

  <main>
${calendarSection(lang, up, false)}

    <!-- ============ HOW IT WORKS ============ -->
    <section class="adv-info" id="advInfo">
      <div class="adv-info-wrap">
        <div>
          <h2>${esc(t.howH)}</h2>
          <ol class="adv-list">
${t.how.map(x => `            <li>${esc(x)}</li>`).join('\n')}
          </ol>
        </div>
        <div>
          <h2>${esc(t.rulesH)}</h2>
          <ul class="adv-list">
${t.rules.map(x => `            <li>${esc(x)}</li>`).join('\n')}
          </ul>
        </div>
      </div>
    </section>
  </main>

${popupBlock(lang, up)}

  <!-- ============ FOOTER ============ -->
  <footer class="site-footer">
    <div class="footer-brand">
      <img src="${up}assets/logo-light.png" alt="Massage 4 Beauty" width="661" height="220" loading="lazy" />
      <p class="footer-copy">${esc(sh.footerCopy)}</p>
      <p class="footer-credit">Website developed by <a href="https://imarket2web.com" target="_blank" rel="noopener">imarket2web</a></p>
    </div>
    <div class="footer-right">
      <a href="${home}">${esc(sh.crumbHome)}</a>
      <a href="${hub}">${esc(sh.navServices)}</a>
      <a href="${home}#prices">${esc(sh.navPrices)}</a>
      <a href="/blog/">${lang === 'ru' ? 'Блог' : 'Blog'}</a>
      <a href="${home}#contact">${esc(sh.navContact)}</a>
      <a href="${up}privacy">${esc(sh.privacyLink)}</a>
      <a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a>
${langSwitch(lang, 'footer-lang')}
    </div>
  </footer>

  <!-- ============ COOKIE BANNER ============ -->
  <div class="cookie-banner" id="cookieBanner" hidden>
    <p class="cookie-text">${esc(sh.cookieText)}</p>
    <div class="cookie-actions">
      <a href="${up}privacy" class="cookie-link">${esc(sh.cookieMore)}</a>
      <button type="button" class="cookie-btn cookie-btn--decline" id="cookieDecline">${esc(sh.cookieDecline)}</button>
      <button type="button" class="cookie-btn cookie-btn--accept" id="cookieAccept">${esc(sh.cookieAccept)}</button>
    </div>
  </div>

  <!-- ============ WHATSAPP ============ -->
  <a class="wa-float" href="https://wa.me/${R.CONTACT.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">
    <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3zm0 23.67c-2 0-3.95-.54-5.65-1.55l-.4-.24-3.97 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.6 4.77 10.6 10.63 0 5.87-4.75 10.67-10.6 10.67zm5.83-7.97c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.6 9.6 0 0 1-1.78-2.2c-.19-.32-.02-.5.14-.65.14-.15.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.3.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.25 3.43 5.44 4.81.76.33 1.35.52 1.81.67.76.24 1.46.2 2 .12.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z"/></svg>
  </a>

  <script src="${up}advent-site.js" defer></script>
  <script src="${up}script.js"></script>
  <script src="${up}advent.js"></script>
</body>
</html>
`;
}

// advent-site.js: the entry points on every page, with only the strings they need.
const SITE_KEYS = ['menu', 'barToday', 'heroToday', 'serviceLine', 'serviceLink'];
function writeSiteScript() {
  const strings = {};
  LANGS.forEach(l => { strings[l] = {}; SITE_KEYS.forEach(k => { strings[l][k] = T[l][k]; }); });
  const src = fs.readFileSync(path.join(__dirname, 'advent-site.src.js'), 'utf8');
  if (!src.includes('/*STRINGS*/null')) throw new Error('advent-site.src.js: STRINGS marker missing');
  const out = '/* GENERATED by tools/render-advent.js from tools/advent-site.src.js - edit those, not this file. */\n' +
    src.replace('/*STRINGS*/null', JSON.stringify(strings));
  fs.writeFileSync(path.join(ROOT, 'advent-site.js'), out, 'utf8');
  console.log('  wrote  advent-site.js');
}

module.exports = { adventUrl, writeSiteScript, calendarSection, popupBlock };

if (require.main === module) {
  writeSiteScript();
  for (const lang of LANGS) {
    const dir = lang === 'cs' ? path.join(ROOT, 'adventni-kalendar') : path.join(ROOT, lang, 'adventni-kalendar');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), stamp(renderAdvent(lang)), 'utf8');
    console.log('  wrote  ' + (lang === 'cs' ? 'adventni-kalendar/' : lang + '/adventni-kalendar/') + 'index.html');
  }
}
