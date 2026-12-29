// beautymassage.cz: what the admin may edit, and the rules a save must pass.
// Same rules as tools/site-data.js (the build refuses anything else as well).

export const FILES = {
  services: 'data/services.json',
  hours: 'data/hours.json',
  contacts: 'data/contacts.json',
  closures: 'data/closures.json',
  notice: 'data/notice.json',
};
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

/* ---------- contacts, closed days, notice ---------- */
export const CONTACT_KEYS = ['phone', 'whatsapp', 'email', 'instagram'];
export const NOTICE_MAX = 160;
const LANG_RU = { cs: 'чешский', en: 'английский', ru: 'русский' };
const isDay = d => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
export const pragueToday = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Prague', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

// brings what a person types to the form the site stores; the check follows
export function cleanContacts(c) {
  const s = k => String((c && c[k]) ?? '').trim();
  const digits = s('phone').replace(/^00/, '+').replace(/[^\d+]/g, '');
  const phone = /^\+420\d{9}$/.test(digits) ? digits.replace(/^(\+420)(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4') : s('phone').replace(/\s+/g, ' ');
  return {
    phone,
    whatsapp: s('whatsapp').replace(/^00/, '').replace(/\D/g, '') || phone.replace(/\D/g, ''),
    email: s('email').toLowerCase(),
    instagram: s('instagram').replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/[/?].*$/, ''),
  };
}
export function checkContacts(c) {
  if (!/^\+\d( ?\d){8,14}$/.test(c.phone)) return 'Телефон: укажите номер с кодом страны, например +420 721 761 411.';
  if (!/^[1-9]\d{8,14}$/.test(c.whatsapp)) return 'WhatsApp: укажите номер с кодом страны.';
  if (!/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(c.email)) return 'E-mail: проверьте адрес.';
  if (!/^[a-z0-9._]{1,30}$/i.test(c.instagram)) return 'Instagram: укажите имя профиля, например massage4beauty_studio.';
  return null;
}

export function checkClosures(list) {
  if (!Array.isArray(list) || list.length > 20) return 'Выходные дни: не больше 20 периодов.';
  for (const c of list) {
    if (!c || !isDay(c.from) || !isDay(c.to)) return 'Выходные дни: укажите обе даты.';
    if (c.from > c.to) return 'Выходные дни: первый день должен быть раньше последнего.';
    if ((Date.parse(c.to) - Date.parse(c.from)) / 864e5 > 92) return 'Выходные дни: период не длиннее трёх месяцев.';
  }
  return null;
}

export function checkNotice(n) {
  if (n === null) return null;
  if (!n || typeof n !== 'object' || !isDay(n.from) || !isDay(n.until)) return 'Объявление: укажите даты показа.';
  if (n.from > n.until) return 'Объявление: первый день должен быть раньше последнего.';
  for (const l of ['cs', 'en', 'ru']) {
    const t = n.text && n.text[l];
    if (typeof t !== 'string' || !t.trim()) return `Объявление: заполните ${LANG_RU[l]} текст.`;
    if (t.trim().length > NOTICE_MAX) return `Объявление: ${LANG_RU[l]} текст длиннее ${NOTICE_MAX} знаков.`;
  }
  return null;
}
