// GET  /admin/api/data  -> current prices, durations, hours (straight from GitHub, so a fresh save shows at once)
// POST /admin/api/data  -> save them as one commit; the build workflow then regenerates the site
import { gh, json, body } from '../_lib.js';
import { FILES, CONTENT_FILE, namesFromContent, checkServices, checkHours, DAYS } from '../_site.js';

export async function onRequestGet({ env }) {
  try {
    const g = gh(env);
    const base = await g.head();
    const [services, hours, content] = await Promise.all([
      g.read(FILES.services, base).then(JSON.parse),
      g.read(FILES.hours, base).then(JSON.parse),
      g.read(CONTENT_FILE, base),
    ]);
    return json({ ok: true, base, services: services.services, hours: hours.days, names: namesFromContent(content) });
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
    const [svcFile, hoursFile] = await Promise.all([
      g.read(FILES.services, b.base).then(JSON.parse),
      g.read(FILES.hours, b.base).then(JSON.parse),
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
