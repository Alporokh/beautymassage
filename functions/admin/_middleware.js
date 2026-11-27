// Every /admin request (the page and the API) needs a valid Cloudflare Access login.
import { verifyAccess, json } from './_lib.js';

export async function onRequest(context) {
  const user = await verifyAccess(context.request, context.env);
  if (!user) {
    const isApi = new URL(context.request.url).pathname.startsWith('/admin/api/');
    return isApi
      ? json({ ok: false, error: 'Нет доступа. Войдите заново.' }, 401)
      : new Response('Access denied', { status: 401, headers: { 'Cache-Control': 'no-store' } });
  }
  context.data.user = user;
  const res = await context.next();
  const out = new Response(res.body, res);
  out.headers.set('Cache-Control', 'no-store');
  out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return out;
}
