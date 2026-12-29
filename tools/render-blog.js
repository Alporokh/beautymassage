/* ============================================================
   Blog generator - Czech only for now:

     blog/index.html             the post list
     blog/<slug>/index.html      one page per post (tools/posts/<slug>.js)

   The posts have no English or Russian twin yet, so each page declares only
   itself (cs + x-default) and the header language switch leads to the
   EN / RU home pages. Hours and address come from visitBlock(), prices
   from content.js, so a post never contradicts the rest of the site.

   Run:  node tools/render-blog.js
   ============================================================ */
const fs = require('fs');
const path = require('path');
const R = require('./render.js');
const { partnersSection } = require('./partners.js');

const ROOT = path.join(__dirname, '..');
const POSTS_DIR = path.join(__dirname, 'posts');
const { ORIGIN, GA, LANG_LABEL, OG_LOCALE, esc, attr, money, servicesMenu, stamp, MENU_LABEL,
        homeUrl, INSTAGRAM, hubUrl, pageUrl, rel, shared, visitBlock, allPages } = R;

const LANG = 'cs';
const PHONE = R.CONTACT.phone;
const PHONE_HREF = R.CONTACT.phoneHref;
const blogUrl = () => `${ORIGIN}/blog/`;
const postUrl = slug => `${ORIGIN}/blog/${slug}/`;

/* ---------- posts ---------- */
const posts = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.js')).map(f => {
  const p = require(path.join(POSTS_DIR, f));
  if (p.slug + '.js' !== f) throw new Error(`${f}: slug "${p.slug}" does not match filename`);
  for (const s of p.services || []) if (!allPages[s]) throw new Error(`${p.slug}: service "${s}" has no page`);
  return p;
}).sort((a, b) => b.published.localeCompare(a.published));

/* ---------- prices from content.js ---------- */
const C = {};
{
  const w = {};
  new Function('window', fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8'))(w);
  Object.assign(C, w.CONTENT[LANG]);
}
function treatment(name) {
  const t = [...C.facial, ...C.body].find(x => x.name === name);
  if (!t) throw new Error('content.js has no treatment "' + name + '"');
  return t;
}
const fill = s => s
  .replace(/\{\{min:([^}]+)\}\}/g, (m, n) => String(treatment(n).min))
  .replace(/\{\{price:([^}]+)\}\}/g, (m, n) => money(treatment(n).price, LANG));

// escape, then turn [label](/path/) into a site-relative link
const inline = s => esc(fill(s)).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g,
  (m, label, href) => `<a href="${attr(href)}" class="visit-more">${label}</a>`);
const plain = s => fill(s).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, '$1');

const dateCs = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d}. ${m}. ${y}`; };

/* ---------- shared chrome (same as the contact page) ---------- */
function langSwitch(extraClass) {
  const links = ['cs', 'en', 'ru'].map(l => l === LANG
    ? `        <a href="${rel(blogUrl())}" class="active" aria-current="true" hreflang="cs">${LANG_LABEL.cs}</a>`
    : `        <a href="${rel(homeUrl(l))}" hreflang="${l}">${LANG_LABEL[l]}</a>`).join('\n');
  return `      <div class="lang-switch${extraClass ? ' ' + extraClass : ''}" role="group" aria-label="Language">\n${links}\n      </div>`;
}

function head({ title, desc, url, ogType, ogImage, ld, up }) {
  const sh = shared[LANG];
  const body = JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }, null, 2).split('\n').join('\n  ');
  return `<!DOCTYPE html>
<html lang="cs" data-lang-fixed="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />

${GA}

  <title>${esc(title)}</title>
  <meta name="description" content="${attr(desc)}" />
  <link rel="canonical" href="${url}" />
  <link rel="alternate" hreflang="cs" href="${url}" />
  <link rel="alternate" hreflang="x-default" href="${url}" />

  <meta property="og:type" content="${ogType}" />
  <meta property="og:locale" content="${OG_LOCALE.cs}" />
  <meta property="og:site_name" content="Massage 4 Beauty" />
  <meta property="og:title" content="${attr(title)}" />
  <meta property="og:description" content="${attr(desc)}" />
  <meta property="og:url" content="${url}" />
${ogImage ? `  <meta property="og:image" content="${ORIGIN}/assets/${ogImage}" />\n` : ''}
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/png" sizes="32x32" href="${up}assets/favicon-32.png" />
  <link rel="apple-touch-icon" href="${up}assets/apple-touch-icon.png" />
  <link rel="manifest" href="${up}site.webmanifest" />

  <link rel="stylesheet" href="${up}fonts.css" />

  <link rel="stylesheet" href="${up}styles.css" />

  <script type="application/ld+json">
  ${body}
  </script>
</head>
<body>

  <!-- ============ HEADER ============ -->
  <header class="site-header" id="top">
    <a href="/" class="brand" aria-label="Massage 4 Beauty">
      <img src="${up}assets/logo.png" alt="Massage 4 Beauty" width="661" height="220" />
    </a>
    <nav class="main-nav" id="main-nav" aria-label="Main">
      <a href="/">${esc(sh.crumbHome)}</a>
${servicesMenu(LANG)}
      <a href="/#prices">${esc(sh.navPrices)}</a>
      <a href="/#about">${esc(sh.navAbout)}</a>
      <a href="/blog/">Blog</a>
      <a href="/#contact">${esc(sh.navContact)}</a>
    </nav>
    <div class="header-right">
${langSwitch()}
      <span class="v-line" aria-hidden="true"></span>
      <a href="tel:${PHONE_HREF}" class="header-phone">${PHONE}</a>
      <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${MENU_LABEL.cs}"><span></span><span></span><span></span></button>
    </div>
  </header>
`;
}

function foot(up) {
  const sh = shared[LANG];
  return `
  <!-- ============ FOOTER ============ -->
  <footer class="site-footer">
    <div class="footer-brand">
      <img src="${up}assets/logo-light.png" alt="Massage 4 Beauty" width="661" height="220" loading="lazy" />
      <p class="footer-copy">${esc(sh.footerCopy)}</p>
      <p class="footer-credit">Website developed by <a href="https://imarket2web.com" target="_blank" rel="noopener">imarket2web</a></p>
    </div>
    <div class="footer-right">
      <a href="/">${esc(sh.crumbHome)}</a>
      <a href="${rel(hubUrl(LANG))}">${esc(sh.navServices)}</a>
      <a href="${rel(blogUrl())}">Blog</a>
      <a href="/#prices">${esc(sh.navPrices)}</a>
      <a href="/#contact">${esc(sh.navContact)}</a>
      <a href="${up}privacy">${esc(sh.privacyLink)}</a>
      <a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a>
${langSwitch('footer-lang')}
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
</body>
</html>
`;
}

/* ---------- author, from the About section of content.js ---------- */
function author() {
  const sh = shared[LANG];
  return { name: sh.aboutName, role: sh.aboutCaption.split(' · ')[0] };
}
const business = { '@id': ORIGIN + '/#business' };

/* ---------- one post ---------- */
function renderPost(p) {
  const sh = shared[LANG];
  const url = postUrl(p.slug);
  const a = author();
  const book = `/?treatment=${encodeURIComponent(p.bookTreatment)}#contact`;

  const blocks = p.body.map(b => {
    if (b.p) return `        <p>${inline(b.p)}</p>`;
    if (b.note) return `        <p class="service-note">${inline(b.note)}</p>`;
    if (b.h2) return `\n        <h2>${esc(b.h2)}</h2>`;
    if (b.h3) return `        <h3>${esc(b.h3)}</h3>`;
    if (b.ul || b.warn) return `        <ul class="service-benefits${b.warn ? ' service-benefits--warn' : ''}">\n` +
      (b.ul || b.warn).map(li => `          <li>${inline(li)}</li>`).join('\n') + '\n        </ul>';
    if (b.steps) return '        <ol class="service-steps">\n' + b.steps.map(([t, d]) => `          <li>
            <strong>${esc(t)}</strong>
            <span>${inline(d)}</span>
          </li>`).join('\n') + '\n        </ol>';
    if (b.img) return `        <figure class="service-hero">
          <img src="../../assets/${b.img.src}" alt="${attr(b.img.alt)}" width="${b.img.w}" height="${b.img.h}" loading="lazy" decoding="async" />
          <figcaption>${esc(b.img.caption)}</figcaption>
        </figure>`;
    throw new Error(p.slug + ': unknown block ' + JSON.stringify(b));
  }).join('\n');

  const faq = p.faq.map(f => `          <details>
            <summary>${esc(f.q)}</summary>
            <p>${esc(f.a)}</p>
          </details>`).join('\n');

  const related = (p.services || []).map(s =>
    `          <li><a href="${rel(pageUrl(LANG, s))}">${esc(allPages[s].strings[LANG].crumb)}</a></li>`).join('\n');

  const sources = p.sources ? `        <h2>Zdroje</h2>
        <ul class="service-benefits">
${p.sources.map(([label, href]) => `          <li><a href="${attr(href)}" class="visit-more" target="_blank" rel="noopener">${esc(label)}</a></li>`).join('\n')}
        </ul>
` : '';

  const ld = [
    {
      '@type': 'BlogPosting', '@id': url + '#post',
      headline: p.h1, description: p.description, url, inLanguage: LANG,
      mainEntityOfPage: url,
      datePublished: p.published, dateModified: p.modified,
      image: `${ORIGIN}/assets/${p.ogImage || p.hero.src}`,
      author: { '@type': 'Person', name: a.name, jobTitle: a.role, url: ORIGIN + '/#about' },
      publisher: { '@type': 'HealthAndBeautyBusiness', name: 'Massage 4 Beauty', ...business },
      isPartOf: { '@type': 'Blog', '@id': blogUrl() + '#blog', url: blogUrl(), name: 'Blog Massage 4 Beauty' },
      about: (p.services || []).map(s => ({ '@id': pageUrl(LANG, s) + '#service' }))
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: sh.crumbHome, item: homeUrl(LANG) },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: blogUrl() },
        { '@type': 'ListItem', position: 3, name: p.crumb }
      ]
    },
    {
      // answers are the visible copy, word for word
      '@type': 'FAQPage', inLanguage: LANG,
      mainEntity: p.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    }
  ];

  return head({ title: p.title, desc: p.description, url, ogType: 'article', ogImage: p.ogImage, ld, up: '../../' }) + `
  <main>
    <article class="service-page">
      <div class="service-wrap">

        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">${esc(sh.crumbHome)}</a>
          <span aria-hidden="true">›</span>
          <a href="${rel(blogUrl())}">Blog</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">${esc(p.crumb)}</span>
        </nav>

        <figure class="service-hero service-hero--card">
          <img src="../../assets/${p.hero.src}" alt="${attr(p.hero.alt)}" width="${p.hero.w}" height="${p.hero.h}" />
        </figure>

        <p class="eyebrow">${esc(p.eyebrow)}</p>
        <h1>${esc(p.h1)}</h1>
        <p class="service-note">${esc(a.name)} · ${esc(a.role)} · <time datetime="${p.published}">${dateCs(p.published)}</time></p>
        <p class="service-lead">${inline(p.lead)}</p>

${blocks}

        <h2>Časté otázky</h2>
        <div class="service-faq">
${faq}
        </div>

        <div class="service-cta">
          <h2>${esc(p.bookH)}</h2>
          <p>${inline(p.bookText)}</p>
          <div class="service-cta-actions">
            <a href="${attr(book)}" class="btn-solid" data-treatment="${attr(p.bookTreatment)}">${esc(sh.svcBookBtn)}</a>
            <a href="tel:${PHONE_HREF}" class="service-cta-phone">${PHONE}</a>
          </div>
        </div>

        <h2>O autorce</h2>
        <p>${esc(a.name)} je ${esc(a.role.toLowerCase())} a masážím obličeje a těla se věnuje více než deset let. Ve studiu Massage 4 Beauty v Praze 4 – Nusle odpovídá na otázky, které klientky kladou nejčastěji.</p>
        <p class="service-note">${esc(p.disclaimer)}</p>

${sources}        <h2 class="service-related-h">Související služby</h2>
        <ul class="service-related">
${related}
        </ul>

${visitBlock(LANG)}

      </div>
    </article>
  </main>
` + foot('../../');
}

/* ---------- card helpers: category from the eyebrow, reading time from the text ---------- */
const category = p => p.category || String(p.eyebrow || '').split('·').pop().trim() || 'Blog';
function readMinutes(p) {
  const parts = [p.lead];
  for (const b of p.body) if (!b.img) for (const v of Object.values(b)) parts.push(Array.isArray(v) ? v.flat().join(' ') : v);
  for (const f of p.faq || []) parts.push(f.q, f.a);
  const words = parts.join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/* ---------- the post list ---------- */
function renderIndex() {
  const sh = shared[LANG];
  const url = blogUrl();
  const cards = posts.map(p => `          <a class="blog-card" href="${rel(postUrl(p.slug))}">
            <span class="blog-card__img"><img src="../assets/${p.hero.src}" alt="${attr(p.hero.alt)}" width="${p.hero.w}" height="${p.hero.h}" loading="lazy" decoding="async" /></span>
            <span class="blog-card__meta"><span class="blog-card__cat">${esc(category(p))}</span><span aria-hidden="true">·</span><span>${readMinutes(p)} min čtení</span></span>
            <span class="blog-card__title">${esc(p.title)}</span>
          </a>`).join('\n');
  const ld = [
    {
      '@type': 'Blog', '@id': url + '#blog', url, name: 'Blog Massage 4 Beauty', inLanguage: LANG,
      publisher: business,
      blogPost: posts.map(p => ({ '@id': postUrl(p.slug) + '#post' }))
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: sh.crumbHome, item: homeUrl(LANG) },
        { '@type': 'ListItem', position: 2, name: 'Blog' }
      ]
    }
  ];
  const title = 'Blog o masážích obličeje a těla | Massage 4 Beauty';
  const desc = 'Rady k masážím obličeje a těla od certifikované masérky z Prahy 4 – Nusle: účinky, kontraindikace a co čekat na první návštěvě.';
  return head({ title, desc, url, ogType: 'website', ld, up: '../' }) + `
  <main>
    <section class="service-page">
      <div class="service-wrap blog-index-head">

        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">${esc(sh.crumbHome)}</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Blog</span>
        </nav>

        <p class="eyebrow">Blog</p>
        <h1>Blog o masážích obličeje a těla</h1>
        <p class="service-lead">Odpovědi na otázky, které klientky kladou ve studiu nejčastěji: jak masáž působí, kdy ji nedělat a co čekat na první návštěvě.</p>

      </div>
      <div class="blog-grid">
${cards}
      </div>
      <div class="service-wrap">

${visitBlock(LANG)}

      </div>
    </section>

${partnersSection(LANG, '../')}
  </main>
` + foot('../');
}

module.exports = { posts, blogUrl, postUrl };

if (require.main === module) {
  const dir = path.join(ROOT, 'blog');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), stamp(renderIndex()), 'utf8');
  console.log('  wrote  blog/index.html');
  for (const p of posts) {
    const d = path.join(dir, p.slug);
    fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, 'index.html'), stamp(renderPost(p)), 'utf8');
    console.log('  wrote  blog/' + p.slug + '/index.html');
  }
}
