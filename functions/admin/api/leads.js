// GET  /admin/api/leads                   -> booking requests from the site form (Cloudflare D1, binding DB)
// POST /admin/api/leads {id, status, note} -> update one request
// Requests older than 12 months are deleted, as the privacy policy says.
import { json, body } from '../_lib.js';
import { ensureLeads } from '../../api/_leads.js';

const STATUSES = ['new', 'contacted', 'booked', 'no_answer', 'spam'];

export async function onRequestGet({ env, request }) {
  if (!env.DB) return json({ ok: false, error: 'База заявок не подключена (нет привязки DB).' }, 503);
  await ensureLeads(env.DB);
  await env.DB.prepare("DELETE FROM leads WHERE created_at < datetime('now', '-12 months')").run();
  const status = new URL(request.url).searchParams.get('status');
  const q = STATUSES.includes(status)
    ? env.DB.prepare('SELECT * FROM leads WHERE status = ? ORDER BY id DESC LIMIT 300').bind(status)
    : env.DB.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT 300');
  const { results } = await q.all();
  const counts = (await env.DB.prepare('SELECT status, COUNT(*) AS n FROM leads GROUP BY status').all()).results;
  return json({ ok: true, items: results, counts });
}

export async function onRequestPost({ env, request }) {
  if (!env.DB) return json({ ok: false, error: 'База заявок не подключена.' }, 503);
  const b = await body(request);
  if (!b || !Number.isInteger(b.id) || !STATUSES.includes(b.status)) return json({ ok: false, error: 'Неверные данные.' }, 400);
  await ensureLeads(env.DB);
  const note = typeof b.note === 'string' ? b.note.slice(0, 1000) : null;
  await env.DB.prepare("UPDATE leads SET status = ?, note = ?, updated_at = datetime('now') WHERE id = ?")
    .bind(b.status, note, b.id).run();
  return json({ ok: true });
}
