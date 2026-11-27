// GET  /admin/api/history          -> recent changes to the editable data, plus the state of the last build
// POST /admin/api/history {sha}    -> put the data back as it was right after that change
import { gh, json, body } from '../_lib.js';
import { FILES, BUILD_WORKFLOW } from '../_site.js';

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
    for (const f of Object.values(FILES)) {
      const text = await g.read(f, b.sha);
      JSON.parse(text);                       // never restore a broken file
      files[f] = text;
    }
    const sha = await g.commit(files, `Admin: restore data from ${b.sha.slice(0, 7)} [CF-Pages-Skip]`);
    return json({ ok: true, sha });
  } catch (e) {
    return json({ ok: false, error: 'Не удалось вернуть версию (' + e.message + ').' }, 502);
  }
}
