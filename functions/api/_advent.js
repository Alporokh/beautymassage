// functions/api/_advent.js
// Advent calendar 2026: the 24 offers, the Prague date and small helpers.
// The underscore keeps this file from becoming a route, and nothing under
// functions/ is served as a static file, so future offers can't be read here.
//
// The Google Sheet tab "Nabídky" is the source of truth once the Apps Script
// is connected (ADVENT_SCRIPT_URL). These rows are the fallback and the seed
// that the script's setup() writes into the sheet.

export const YEAR = 2026;
export const CAMPAIGN = "advent_2026";
export const CODE_DAYS = 14;
// The calm winter look stays on the homepage until spring.
export const WINTER_UNTIL = { month: 3, day: 20 };

// [day, cs, en, ru, price CZK (0 = any treatment), discount %, service slug, extra]
// extra (optional): { gift: { cs, en, ru } } a free extra instead of a discount,
//                   { fixed: 950 } a set price for the whole package.
export const OFFERS = [
  [1, "Bukální masáž", "Buccal Massage", "Буккальный массаж", 800, 10, "bukalni-masaz"],
  [2, "Masáž Gua Sha", "Gua Sha Massage", "Массаж гуаша", 800, 10, "gua-sha-masaz-obliceje"],
  [3, "Medová masáž", "Honey Massage", "Медовый массаж", 1500, 15, "medova-masaz"],
  [4, "Lymfatická masáž obličeje", "Facial Lymphatic Massage", "Лимфодренажный массаж лица", 1000, 10, "lymfaticka-masaz-obliceje"],
  [5, "Masáž zad", "Back Massage", "Массаж спины", 700, 10, "masaz-zad"],
  [6, "Autorská masáž od Liudmyly", "Signature Massage by Liudmyla", "Авторский массаж от Людмилы", 1600, 0, "autorska-masaz-obliceje",
    { gift: { cs: "alginátová maska jako dárek", en: "an alginate mask as a gift", ru: "альгинатная маска в подарок" } }],
  [7, "Bukální masáž", "Buccal Massage", "Буккальный массаж", 800, 0, "bukalni-masaz",
    { gift: { cs: "masáž Gua Sha jako dárek", en: "a Gua Sha massage as a gift", ru: "массаж гуаша в подарок" } }],
  [8, "Vakuová masáž obličeje + alginátová maska", "Vacuum (Cupping) Facial Massage + alginate mask", "Вакуумный массаж лица + альгинатная маска", 1050, 0, "vakuova-masaz-obliceje",
    { fixed: 950 }],
  [9, "Libovolná masáž", "Any massage", "Любой массаж", 0, 10, ""],
  [10, "Autorská masáž od Liudmyly", "Signature Massage by Liudmyla", "Авторский массаж от Людмилы", 1600, 15, "autorska-masaz-obliceje"],
  [11, "Masáž hlavy", "Head Massage", "Массаж головы", 600, 10, "masaz-hlavy"],
  [12, "Vakuová masáž obličeje", "Vacuum (Cupping) Facial Massage", "Вакуумный массаж лица", 800, 15, "vakuova-masaz-obliceje"],
  [13, "Klasická masáž", "Classic Massage", "Классический массаж", 1300, 10, "klasicka-masaz"],
  [14, "Masáž krku, dekoltu a rukou", "Neck, Décolleté & Hands Massage", "Массаж шеи, декольте и рук", 1200, 10, "masaz-krku-dekoltu-a-rukou"],
  [15, "Lymfodrenážní masáž", "Lymphatic Drainage Massage", "Лимфодренажный массаж", 1500, 15, "lymfaticka-masaz"],
  [16, "Masáž bambusovými metličkami", "Massage with Bamboo Whisks", "Массаж бамбуковыми вениками", 1200, 10, "masaz-bambusovymi-metlickami"],
  [17, "Vakuová masáž těla", "Vacuum (Cupping) Body Massage", "Вакуумный массаж тела", 1200, 15, "vakuova-masaz-tela"],
  [18, "Sportovní masáž", "Sports Massage", "Спортивный массаж", 1600, 10, "sportovni-masaz"],
  [19, "Autorská masáž od Liudmyly", "Signature Massage by Liudmyla", "Авторский массаж от Людмилы", 1600, 10, "autorska-masaz-obliceje"],
  [20, "Dárkový poukaz", "Gift voucher", "Подарочный сертификат", 2000, 10, "darkovy-poukaz"],
  [21, "Lymfatická masáž obličeje + alginátová maska", "Facial Lymphatic Massage + alginate mask", "Лимфодренажный массаж лица + альгинатная маска", 1250, 15, "lymfaticka-masaz-obliceje"],
  [22, "Autorská masáž od Liudmyly + masáž hlavy", "Signature Massage by Liudmyla + head massage", "Авторский массаж от Людмилы + массаж головы", 2200, 10, "autorska-masaz-obliceje"],
  [23, "Medová masáž + masáž zad", "Honey Massage + back massage", "Медовый массаж + массаж спины", 2200, 10, "medova-masaz"],
  [24, "Libovolná procedura v lednu", "Any treatment in January", "Любая процедура в январе", 0, 20, ""],
].map(([day, cs, en, ru, price, pct, slug, extra]) =>
  ({ day, cs, en, ru, price, pct, slug, gift: (extra && extra.gift) || null, fixed: (extra && extra.fixed) || 0 }));

export const LANGS = ["cs", "en", "ru"];

// Today's date in Prague, from the server clock. ADVENT_TODAY (YYYY-MM-DD)
// overrides it for testing on a preview deployment; visitors can't set it.
export function pragueDate(env) {
  const mock = env && env.ADVENT_TODAY;
  if (mock && /^\d{4}-\d{2}-\d{2}$/.test(mock)) {
    const [y, m, d] = mock.split("-").map(Number);
    return { y, m, d };
  }
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Prague", year: "numeric", month: "numeric", day: "numeric",
  }).formatToParts(new Date());
  const get = t => +parts.find(p => p.type === t).value;
  return { y: get("year"), m: get("month"), d: get("day") };
}

// before: until 30 November. live: 1 to 24 December.
// winter: 25 December until spring. off: after that.
export function phaseOf({ y, m, d }) {
  if (y < YEAR || (y === YEAR && m < 12)) return "before";
  if (y === YEAR && m === 12 && d <= 24) return "live";
  if ((y === YEAR && m === 12) ||
      (y === YEAR + 1 && (m < WINTER_UNTIL.month || (m === WINTER_UNTIL.month && d <= WINTER_UNTIL.day)))) return "winter";
  return "off";
}

// The price the client pays: the set price, the full price with a gift, or the discount rounded to 10.
export const discounted = o => o.fixed ? o.fixed : o.gift ? o.price
  : Math.round(o.price * (100 - o.pct) / 100 / 10) * 10;

// How the deal reads in each language: a short badge for the door and the
// medal, and a phrase for the bar, the popup and the confirmations.
const MONEY = { cs: " Kč", en: " CZK", ru: " крон" };
const money = (n, lang) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (MONEY[lang] || MONEY.cs);
const DEAL = {
  cs: { pct: "sleva {pct} %", fixed: "za {price}" },
  en: { pct: "{pct} % off", fixed: "for {price}" },
  ru: { pct: "скидка {pct} %", fixed: "за {price}" },
};
export function dealOf(o, lang) {
  const t = DEAL[lang] || DEAL.cs;
  if (o.gift) return { kind: "gift", badge: "🎁", deal: o.gift[lang] || o.gift.cs };
  if (o.fixed) return { kind: "fixed", badge: money(o.fixed, lang), deal: t.fixed.replace("{price}", money(o.fixed, lang)) };
  return { kind: "pct", badge: "−" + o.pct + " %", deal: t.pct.replace("{pct}", o.pct) };
}

// "1 000 Kč", with ordinary spaces (Telegram, e-mail, sheet).
export const czk = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Kč";

// Prague date + n days, as "18. 12. 2026" and as ISO.
export function plusDays({ y, m, d }, n) {
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return {
    text: `${t.getUTCDate()}. ${t.getUTCMonth() + 1}. ${t.getUTCFullYear()}`,
    iso: t.toISOString().slice(0, 10),
  };
}

export const CODE_ABC = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export function makeCode(day) {
  const pick = new Uint32Array(4);
  crypto.getRandomValues(pick);
  return "M4B-" + String(day).padStart(2, "0") + "-" +
    Array.from(pick, n => CODE_ABC[n % CODE_ABC.length]).join("");
}
export const codeFits = (code, day) =>
  new RegExp("^M4B-" + String(day).padStart(2, "0") + "-[" + CODE_ABC + "]{4}$").test(String(code || ""));

// +420 777 123 456 → 420777123456 (bare 9 digits are Czech numbers).
export function normPhone(p) {
  let n = String(p || "").replace(/\D/g, "");
  if (n.startsWith("00")) n = n.slice(2);
  if (n.length === 9) n = "420" + n;
  return n;
}

// Offers: from the sheet when the script is connected (cached 10 minutes at
// the edge), otherwise the rows above. A sheet failure never breaks the page.
export async function loadOffers(env, ctx) {
  const url = env.ADVENT_SCRIPT_URL, key = env.ADVENT_SECRET;
  if (!url || !key) return OFFERS;
  const cacheKey = new Request("https://advent.internal/offers-v2");
  const cache = caches.default;
  const hit = await cache.match(cacheKey);
  if (hit) return hit.json();
  try {
    const res = await fetch(url + "?action=offers&key=" + encodeURIComponent(key));
    const data = await res.json();
    const rows = Array.isArray(data.offers) ? data.offers.map(r => ({
      day: +r.den, cs: String(r.procedura_cs || ""), en: String(r.procedura_en || r.procedura_cs || ""),
      ru: String(r.procedura_ru || r.procedura_cs || ""), price: +r.cena_kc || 0, pct: +r.sleva_pct || 0,
      slug: String(r.url_sluzby || "").replace(/^.*\/masaze\//, "").replace(/\/$/, ""),
      gift: r.darek_cs ? { cs: String(r.darek_cs), en: String(r.darek_en || r.darek_cs), ru: String(r.darek_ru || r.darek_cs) } : null,
      fixed: +r.cena_akce || 0,
    })).filter(o => o.day >= 1 && o.day <= 24 && o.cs && (o.pct > 0 || o.gift || o.fixed)) : [];
    if (rows.length !== 24) return OFFERS;
    rows.sort((a, b) => a.day - b.day);
    const put = cache.put(cacheKey, new Response(JSON.stringify(rows), {
      headers: { "Cache-Control": "max-age=600", "Content-Type": "application/json" },
    }));
    if (ctx && ctx.waitUntil) ctx.waitUntil(put); else await put;
    return rows;
  } catch (e) {
    return OFFERS;
  }
}

export function json(obj, status = 200, headers = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  });
}

export function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
