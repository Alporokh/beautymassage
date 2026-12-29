/* ============================================================
   Editable site data: the single source of truth for prices,
   durations, opening hours, contacts, closed days and the notice
   (data/*.json, edited in /admin/).

   Everything else is derived from it:
     content.js        price / min of every price-list entry, visitHours
     tools/pages/*.js  {{price}}, {{min}} tokens, resolved by render.js
     homepage schema   openingHoursSpecification, priceRange
     llms.txt          opening hours line, contacts
     every page        {{phone}} / {{email}} in the texts, WhatsApp and Instagram links

   Run `node tools/build.js` after editing data/*.json (the GitHub
   Action does it automatically on every push that touches data/).
   ============================================================ */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = f => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'));

const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const DAY_NAME = {
  cs: ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
};
const SCHEMA_DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const CLOSED = { cs: 'zavřeno', en: 'closed', ru: 'выходной' };
// every value reads correctly with "minut" / "minutes" / "минут"
const ALLOWED_MINUTES = [15, 30, 45, 60, 75, 90, 120];

function load() {
  const services = read('services.json').services;
  const hours = read('hours.json').days;
  validate(services, hours);
  const byId = Object.fromEntries(services.map(s => [s.id, s]));
  const contacts = loadContacts(read('contacts.json'));
  const closures = loadClosures(read('closures.json').closures);
  const notice = loadNotice(read('notice.json').notice);
  return { services, byId, hours, contacts, closures, notice };
}

/* ---------- contacts, closed days, notice ---------- */
// today in Prague; SITE_TODAY=YYYY-MM-DD only for tests
const today = () => process.env.SITE_TODAY ||
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const isDay = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;

function loadContacts(c) {
  const bad = k => { throw new Error(`data/contacts.json: bad ${k}: ${c[k]}`); };
  if (!/^\+\d( ?\d){8,14}$/.test(c.phone)) bad('phone');
  if (!/^[1-9]\d{8,14}$/.test(c.whatsapp)) bad('whatsapp');
  if (!/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(c.email)) bad('email');
  if (!/^[a-z0-9._]{1,30}$/i.test(c.instagram)) bad('instagram');
  return { phone: c.phone, phoneHref: c.phone.replace(/ /g, ''), whatsapp: c.whatsapp, email: c.email, instagram: c.instagram };
}
const fillContacts = (s, c) => s.replace(/\{\{(phone|email)\}\}/g, (m, k) => c[k]);

// privacy.html is hand-written, so its contacts are replaced in place
function syncPrivacy(html, c, rightsText) {
  let hits = 0;
  const put = (re, fn) => { html = html.replace(re, (...a) => { hits++; return fn(...a); }); };
  put(/(<a href="tel:)[^"]*("[^>]*>)[^<]*/g, (m, a, b) => a + c.phoneHref + b + c.phone);
  put(/(<a href="mailto:)[^"]*("[^>]*>)[^<]*/g, (m, a, b) => a + c.email + b + c.email);
  put(/https:\/\/wa\.me\/\d+/g, () => 'https://wa.me/' + c.whatsapp);
  put(/https:\/\/www\.instagram\.com\/[^"\/]+\//g, () => `https://www.instagram.com/${c.instagram}/`);
  put(/(data-i18n="privacyRightsHow">)[^<]*/g, (m, a) => a + rightsText);
  if (hits !== 6) throw new Error(`privacy.html: expected 6 places with contacts, found ${hits}`);
  return html;
}

// passed periods are dropped, the rest sorted by date
function loadClosures(list) {
  if (!Array.isArray(list)) throw new Error('data/closures.json: closures must be a list');
  for (const c of list) if (!isDay(c.from) || !isDay(c.to) || c.from > c.to) throw new Error(`data/closures.json: bad period ${JSON.stringify(c)}`);
  return list.filter(c => c.to >= today()).sort((a, b) => (a.from < b.from ? -1 : 1));
}
const CLOSED_LABEL = { cs: 'Zavřeno', en: 'Closed', ru: 'Закрыто' };
const EN_MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function dayText(d, lang, withYear) {
  const [y, m, n] = d.split('-').map(Number);
  if (lang === 'en') return `${n} ${EN_MONTH[m - 1]}${withYear ? ' ' + y : ''}`;
  return lang === 'cs' ? `${n}. ${m}.${withYear ? ' ' + y : ''}` : `${String(n).padStart(2, '0')}.${String(m).padStart(2, '0')}${withYear ? '.' + y : ''}`;
}
function closureText(c, lang) {
  const oneYear = c.from.slice(0, 4) === c.to.slice(0, 4);
  return `${CLOSED_LABEL[lang]}: ` + (c.from === c.to ? dayText(c.from, lang, true) : `${dayText(c.from, lang, !oneYear)} - ${dayText(c.to, lang, true)}`);
}
const closuresLlms = list => list.map(c => '; ' + closureText(c, 'en').replace('Closed:', 'closed')).join('');

function loadNotice(n) {
  if (n === null) return null;
  if (!isDay(n.from) || !isDay(n.until) || n.from > n.until) throw new Error('data/notice.json: bad dates');
  for (const l of ['cs', 'en', 'ru']) if (!n.text || typeof n.text[l] !== 'string' || !n.text[l].trim() || n.text[l].length > 160) throw new Error(`data/notice.json: bad text (${l})`);
  return n.until >= today() ? n : null;
}

function validate(services, hours) {
  const ids = new Set();
  for (const s of services) {
    if (ids.has(s.id)) throw new Error(`data/services.json: duplicate id ${s.id}`);
    ids.add(s.id);
    if (!Number.isInteger(s.price) || s.price < 50 || s.price > 20000) throw new Error(`data/services.json: bad price for ${s.id}: ${s.price}`);
    if (!ALLOWED_MINUTES.includes(s.minutes)) throw new Error(`data/services.json: bad minutes for ${s.id}: ${s.minutes} (allowed ${ALLOWED_MINUTES.join(', ')})`);
  }
  let open = 0;
  for (const d of DAYS) {
    const h = hours[d];
    if (h === null) continue;
    open++;
    if (!Array.isArray(h) || h.length !== 2 || !h.every(t => /^([01]\d|2[0-3]):[0-5]\d$/.test(t)) || h[0] >= h[1]) {
      throw new Error(`data/hours.json: bad hours for ${d}: ${JSON.stringify(h)}`);
    }
  }
  if (!open) throw new Error('data/hours.json: every day is closed');
}

/* 1600 -> "1 600" (sep = the separator the sentence uses: space or no-break space) */
const group = (n, sep = ' ') => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep);

/* ---------- opening hours ---------- */
const short = t => t.replace(/^0/, '');
// runs of consecutive days with the same hours, in week order
function runs(hours) {
  const out = [];
  DAYS.forEach((d, i) => {
    const h = hours[d];
    const key = h ? h.join('-') : null;
    const last = out[out.length - 1];
    if (last && last.key === key && last.end === i - 1) last.end = i;
    else out.push({ key, h, start: i, end: i });
  });
  return out;
}
const span = (names, r) => r.start === r.end ? names[r.start] : names[r.start] + '-' + names[r.end];
const closedDays = (hours, names) => DAYS.map((d, i) => (hours[d] ? null : names[i])).filter(Boolean);

function hoursText(hours, lang) {
  const names = DAY_NAME[lang];
  const parts = runs(hours).filter(r => r.h).map(r => `${span(names, r)} ${short(r.h[0])}-${short(r.h[1])}`);
  const closed = closedDays(hours, names);
  if (closed.length) parts.push(`${closed.join(', ')} ${CLOSED[lang]}`);
  return parts.join(' · ');
}

function hoursLlms(hours) {
  const names = DAY_NAME.en;
  const parts = runs(hours).filter(r => r.h).map(r => `${span(names, r)} ${short(r.h[0])}-${short(r.h[1])}`);
  const closed = closedDays(hours, names);
  if (closed.length) parts.push('closed ' + (closed.length === 1 ? closed[0] : closed.slice(0, -1).join(', ') + ' and ' + closed[closed.length - 1]));
  return parts.join('; ');
}

function hoursSchema(hours, closures = []) {
  const byKey = new Map();
  DAYS.forEach((d, i) => {
    const h = hours[d];
    if (!h) return;
    const k = h.join('-');
    if (!byKey.has(k)) byKey.set(k, { '@type': 'OpeningHoursSpecification', dayOfWeek: [], opens: h[0], closes: h[1] });
    byKey.get(k).dayOfWeek.push(SCHEMA_DAY[i]);
  });
  // opens = closes = 00:00 with dates is how Google reads "closed all day"
  return [...byKey.values(), ...closures.map(c => ({
    '@type': 'OpeningHoursSpecification', opens: '00:00', closes: '00:00', validFrom: c.from, validThrough: c.to,
  }))];
}

/* ---------- page tokens ----------
   {{price}} / {{min}}          this page's own service
   {{price:id}} / {{min:id}}    another service (cross references)
   {{minprice:face}}            cheapest service in a group (face | body)
   A trailing "_" ({{price_}}, {{price:id_}}) uses a no-break space as the
   thousands separator, as some sentences do. */
const TOKEN = /\{\{(price|min|minprice)(?::([a-z0-9-]+?))?(_)?\}\}/g;

function resolveTokens(value, own, data) {
  if (typeof value === 'string') {
    return value.replace(TOKEN, (m, kind, ref, nb) => {
      const sep = nb ? ' ' : ' ';
      if (kind === 'minprice') {
        const list = data.services.filter(s => s.group === ref);
        if (!list.length) throw new Error(`unknown group in ${m}`);
        return group(Math.min(...list.map(s => s.price)), sep);
      }
      const s = ref ? data.byId[ref] : own;
      if (!s) throw new Error(`token ${m} has no service`);
      return kind === 'price' ? group(s.price, sep) : String(s.minutes);
    });
  }
  if (Array.isArray(value)) return value.map(v => resolveTokens(v, own, data));
  if (value && typeof value === 'object') {
    const o = {};
    for (const k of Object.keys(value)) o[k] = resolveTokens(value[k], own, data);
    return o;
  }
  return value;
}

/* Page object with price / minutes / tokens filled in from data/services.json.
   p.priceId points a page at another service's price (masaz-obliceje shows
   the signature massage). Pages without a service (the voucher) pass through. */
function applyToPage(p, data) {
  const s = data.byId[p.priceId || p.slug];
  const out = resolveTokens(p, s, data);
  if (s) { out.price = s.price; out.minutes = s.minutes; }
  return out;
}

/* ---------- content.js (shipped to the browser, so it is rewritten in place) ---------- */
function applyToContent(data) {
  const file = path.join(ROOT, 'content.js');
  const before = fs.readFileSync(file, 'utf8');
  let hits = 0;
  let src = before.replace(/(\{ id: "([a-z0-9-]+)",[^\n]*?min: )(\d+)(, price: )(\d+)/g, (m, a, id, min, b) => {
    const s = data.byId[id];
    if (!s) throw new Error(`content.js: id ${id} is not in data/services.json`);
    hits++;
    return a + s.minutes + b + s.price;
  });
  if (hits !== data.services.length * 3) throw new Error(`content.js: expected ${data.services.length * 3} price entries, found ${hits}`);
  // one visitHours per language block, in file order: en, cs, ru
  const order = ['en', 'cs', 'ru'];
  let k = 0;
  src = src.replace(/(visitHours: ")[^"]*(")/g, (m, a, b) => a + hoursText(data.hours, order[k++]) + b);
  if (k !== 3) throw new Error(`content.js: expected 3 visitHours, found ${k}`);
  // contacts: the old e-mail also stands inside the privacy texts
  const was = src.match(/\bphone: "([^"]+)",\s+email: "([^"]+)"/);
  if (!was) throw new Error('content.js: phone / email lines not found');
  src = src.split(was[2]).join(data.contacts.email)
    .replace(`phone: "${was[1]}"`, () => `phone: "${data.contacts.phone}"`);
  if (src !== before) fs.writeFileSync(file, src);
  return src !== before;
}

function priceRange(data, cur = 'CZK') {
  const p = data.services.map(s => s.price);
  return `${group(Math.min(...p))}–${group(Math.max(...p))} ${cur}`;
}

module.exports = { today, fillContacts, syncPrivacy, closureText, closuresLlms, load, applyToPage, applyToContent, resolveTokens, hoursText, hoursLlms, hoursSchema, priceRange, group, ALLOWED_MINUTES };
