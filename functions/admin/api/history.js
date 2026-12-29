// GET  /admin/api/history          -> recent changes to the editable data, plus the state of the last build
// POST /admin/api/history {sha}    -> put the data back as it was right after that change
import { gh, json, body } from '../_lib.js';
import { FILES, BUILD_WORKFLOW, checkServices, checkHours, checkContacts, checkClosures, checkNotice } from '../_site.js';

export async function onRequestGet({ env }) {
  try {
    const g = gh(env);
    const [list, build, head] = await Promise.all([g.history('data', 20), g.lastBuild(BUILD_WORKFLOW).catch(() => null), g.head()]);
    const items = list.map(c => ({
      sha: c.sha,
      at: c.commit.author.date,
      message: c.commit.message.replace(/\s*\[CF-Pages-Skip\]/g, '').split('\n')[0],
    }));
    return json({ ok: true, items, build, head });
  } catch (e) {
    return json({ ok: false, error: 'Не удалось загрузить историю (' + e.message + ').' }, 502);
  }
}

export async function onRequestPost({ request, env }) {
  const b = await body(request);
  if (!b || !/^[0-9a-f]{40}$/.test(b.sha || '')) return json({ ok: false, error: 'Неверная версия.' }, 400);
  try {
    const g = gh(env);
    const files = {};
    for (const [key, f] of Object.entries(FILES)) {
      // a version from before this file existed leaves it as it is now
      const old = await g.read(f, b.sha).then(JSON.parse).catch(e => { if (e.status === 404) return null; throw e; });
      if (!old) continue;
      const now = JSON.parse(await g.read(f));
      let next = old;
      let err = null;
      if (key === 'services') {
        // the price list may have grown since: keep today's list, take the old figures
        const was = new Map(old.services.map(s => [s.id, s]));
        next = { ...now, services: now.services.map(s => { const o = was.get(s.id); return o ? { ...s, price: o.price, minutes: o.minutes } : s; }) };
        err = checkServices(next.services, now.services);
      }
      if (key === 'hours') err = checkHours(old.days);
      if (key === 'contacts') err = checkContacts(old);
      if (key === 'closures') err = checkClosures(old.closures);
      if (key === 'notice') err = checkNotice(old.notice);
      if (err) return json({ ok: false, error: err }, 400);   // never restore a broken file
      if (JSON.stringify(next) !== JSON.stringify(now)) files[f] = JSON.stringify(next, null, 2) + '\n';
    }
    if (!Object.keys(files).length) return json({ ok: true, unchanged: true });
    const sha = await g.commit(files, `Admin: restore data from ${b.sha.slice(0, 7)} [CF-Pages-Skip]`);
    return json({ ok: true, sha });
  } catch (e) {
    return json({ ok: false, error: 'Не удалось вернуть версию (' + e.message + ').' }, 502);
  }
}
