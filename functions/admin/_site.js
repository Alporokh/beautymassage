// beautymassage.cz: what the admin may edit, and the rules a save must pass.
// Same rules as tools/site-data.js (the build refuses anything else as well).

export const FILES = { services: 'data/services.json', hours: 'data/hours.json' };
export const CONTENT_FILE = 'content.js';
export const BUILD_WORKFLOW = 'build.yml';
export const SITE_URL = 'https://beautymassage.cz';

export const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
export const ALLOWED_MINUTES = [15, 30, 45, 60, 75, 90, 120];

// service names for the admin list, read from content.js (blocks in file order: en, cs, ru)
export function namesFromContent(src) {
  const re = /\{ id: "([a-z0-9-]+)", name: "((?:[^"\\]|\\.)*)"/g;
  const order = ['en', 'cs', 'ru'];
  const seen = {};
  const names = {};
  let m;
  while ((m = re.exec(src))) {
    const id = m[1];
    const lang = order[seen[id] = (seen[id] ?? -1) + 1];
    if (!lang) continue;
    (names[id] = names[id] || {})[lang] = JSON.parse('"' + m[2] + '"');
  }
  return names;
}

// returns an error text (Russian, shown to the user) or null
export function checkServices(list, current) {
  const known = new Map(current.map(s => [s.id, s]));
  if (!Array.isArray(list) || list.length !== current.length) return 'Список услуг не совпадает с сайтом. Обновите страницу.';
  for (const s of list) {
    const c = known.get(s && s.id);
    if (!c) return `Неизвестная услуга: ${s && s.id}`;
    if (!Number.isInteger(s.price) || s.price < 50 || s.price > 20000) return `Цена «${s.id}» должна быть целым числом от 50 до 20 000 Kč.`;
    if (!ALLOWED_MINUTES.includes(s.minutes)) return `Длительность «${s.id}»: выберите из списка.`;
  }
  return null;
}

export function checkHours(days) {
  if (!days || typeof days !== 'object') return 'Нет данных о часах работы.';
  let open = 0;
  for (const d of DAYS) {
    const h = days[d];
    if (h === null) continue;
    open++;
    if (!Array.isArray(h) || h.length !== 2 || !h.every(t => /^([01]\d|2[0-3]):[0-5]\d$/.test(t)) || h[0] >= h[1]) {
      return `Проверьте время для дня «${d}»: начало должно быть раньше конца.`;
    }
  }
  if (!open) return 'Хотя бы один день должен быть рабочим.';
  return null;
}
