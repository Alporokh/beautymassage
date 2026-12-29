// GET  /admin/api/data  -> current prices, durations, hours, contacts, closed days, notice (straight from GitHub, so a fresh save shows at once)
// POST /admin/api/data  -> save them as one commit; the build workflow then regenerates the site
import { gh, json, body } from '../_lib.js';
import {
  FILES, CONTENT_FILE, CONTACT_KEYS, DAYS, namesFromContent, pragueToday,
  checkServices, checkHours, cleanContacts, checkContacts, checkClosures, checkNotice,
} from '../_site.js';

export async function onRequestGet({ env }) {
  try {
    const g = gh(env);
    const base = await g.head();
    const [services, hours, contacts, closures, notice, content] = await Promise.all([
      g.read(FILES.services, base).then(JSON.parse),
      g.read(FILES.hours, base).then(JSON.parse),
      g.read(FILES.contacts, base).then(JSON.parse),
      g.read(FILES.closures, base).then(JSON.parse),
      g.read(FILES.notice, base).then(JSON.parse),
      g.read(CONTENT_FILE, base),
    ]);
    return json({
      ok: true, base, today: pragueToday(),
      services: services.services, hours: hours.days, names: namesFromContent(content),
      contacts: Object.fromEntries(CONTACT_KEYS.map(k => [k, contacts[k]])),
      closures: closures.closures, notice: notice.notice,
    });
  } catch (e) {
    return json({ ok: false, error: 'Не удалось загрузить данные с GitHub (' + e.message + ').' }, 502);
  }
}

const DAY_RU = { mon: 'пн', tue: 'вт', wed: 'ср', thu: 'чт', fri: 'пт', sat: 'сб', sun: 'вс' };

export async function onRequestPost({ request, env }) {
  const b = await body(request);
  if (!b || !b.base) return json({ ok: false, error: 'Пустой запрос.' }, 400);
  try {
    const g = gh(env);
    const [svcFile, hoursFile, contactsFile, closuresFile, noticeFile] = await Promise.all([
      g.read(FILES.services, b.base).then(JSON.parse),
      g.read(FILES.hours, b.base).then(JSON.parse),
      g.read(FILES.contacts, b.base).then(JSON.parse),
      g.read(FILES.closures, b.base).then(JSON.parse),
      g.read(FILES.notice, b.base).then(JSON.parse),
    ]);
    const files = {};
    const changes = [];

    if (b.services) {
      const err = checkServices(b.services, svcFile.services);
      if (err) return json({ ok: false, error: err }, 400);
      const next = new Map(b.services.map(s => [s.id, s]));
      svcFile.services = svcFile.services.map(s => {
        const n = next.get(s.id);
        if (n.price !== s.price) changes.push(`${s.id} ${s.price}→${n.price} Kč`);
        if (n.minutes !== s.minutes) changes.push(`${s.id} ${s.minutes}→${n.minutes} min`);
        return { ...s, price: n.price, minutes: n.minutes };   // only price and minutes are editable
      });
      files[FILES.services] = JSON.stringify(svcFile, null, 2) + '\n';
    }

    if (b.hours) {
      const err = checkHours(b.hours);
      if (err) return json({ ok: false, error: err }, 400);
      const days = {};
      for (const d of DAYS) {
        days[d] = b.hours[d] === null ? null : [b.hours[d][0], b.hours[d][1]];
        if (JSON.stringify(days[d]) !== JSON.stringify(hoursFile.days[d])) changes.push(`${DAY_RU[d]} ${days[d] ? days[d].join('-') : 'выходной'}`);
      }
      hoursFile.days = days;
      files[FILES.hours] = JSON.stringify(hoursFile, null, 2) + '\n';
    }

    if (b.contacts) {
      const next = cleanContacts(b.contacts);
      const err = checkContacts(next);
      if (err) return json({ ok: false, error: err }, 400);
      const changed = CONTACT_KEYS.filter(k => next[k] !== contactsFile[k]);
      if (changed.length) {
        changes.push(...changed);
        files[FILES.contacts] = JSON.stringify({ ...contactsFile, ...next }, null, 2) + '\n';
      }
    }

    if (b.closures !== undefined) {
      const err = checkClosures(b.closures);
      if (err) return json({ ok: false, error: err }, 400);
      const today = pragueToday();
      const next = b.closures.map(c => ({ from: c.from, to: c.to })).filter(c => c.to >= today).sort((x, y) => (x.from < y.from ? -1 : 1));
      const before = closuresFile.closures.filter(c => c.to >= today);
      if (JSON.stringify(next) !== JSON.stringify(before)) {
        changes.push('closed days');
        files[FILES.closures] = JSON.stringify({ ...closuresFile, closures: next }, null, 2) + '\n';
      }
    }

    if (b.notice !== undefined) {
      const err = checkNotice(b.notice);
      if (err) return json({ ok: false, error: err }, 400);
      const n = b.notice;
      const line = t => t.trim().replace(/\s+/g, ' ');
      const next = n && { from: n.from, until: n.until, text: { cs: line(n.text.cs), en: line(n.text.en), ru: line(n.text.ru) } };
      if (JSON.stringify(next) !== JSON.stringify(noticeFile.notice)) {
        changes.push(next ? 'notice' : 'notice off');
        files[FILES.notice] = JSON.stringify({ ...noticeFile, notice: next }, null, 2) + '\n';
      }
    }

    if (!changes.length) return json({ ok: true, unchanged: true });
    // the repository is public: the message names what changed, never who changed it.
    // [CF-Pages-Skip]: Cloudflare deploys the build commit that follows, not this one.
    const message = `Admin: ${changes.slice(0, 6).join(', ')}${changes.length > 6 ? ` (+${changes.length - 6})` : ''} [CF-Pages-Skip]`;
    const sha = await g.commit(files, message, b.base);
    return json({ ok: true, sha, changes });
  } catch (e) {
    if (e.status === 409) return json({ ok: false, error: 'Данные успели измениться в другой вкладке или у другого человека. Обновите страницу и повторите.' }, 409);
    return json({ ok: false, error: 'Не удалось сохранить (' + e.message + ').' }, 502);
  }
}
