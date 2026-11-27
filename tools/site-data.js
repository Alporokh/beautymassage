/* ============================================================
   Editable site data: the single source of truth for prices,
   durations and opening hours (data/*.json, edited in /admin/).

   Everything else is derived from it:
     content.js        price / min of every price-list entry, visitHours
     tools/pages/*.js  {{price}}, {{min}} tokens, resolved by render.js
     homepage schema   openingHoursSpecification, priceRange
     llms.txt          opening hours line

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
  return { services, byId, hours };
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

function hoursSchema(hours) {
  const byKey = new Map();
  DAYS.forEach((d, i) => {
    const h = hours[d];
    if (!h) return;
    const k = h.join('-');
    if (!byKey.has(k)) byKey.set(k, { '@type': 'OpeningHoursSpecification', dayOfWeek: [], opens: h[0], closes: h[1] });
    byKey.get(k).dayOfWeek.push(SCHEMA_DAY[i]);
  });
  return [...byKey.values()];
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
  if (src !== before) fs.writeFileSync(file, src);
  return src !== before;
}

function priceRange(data, cur = 'CZK') {
  const p = data.services.map(s => s.price);
  return `${group(Math.min(...p))}–${group(Math.max(...p))} ${cur}`;
}

module.exports = { load, applyToPage, applyToContent, resolveTokens, hoursText, hoursLlms, hoursSchema, priceRange, group, ALLOWED_MINUTES };
