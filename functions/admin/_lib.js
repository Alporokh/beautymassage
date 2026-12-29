// Shared helpers for the /admin/ functions: Cloudflare Access check, GitHub API, JSON replies.
// Site-specific rules (which files, what is valid) live in _site.js, so this file can be
// copied unchanged to another client's site.

export function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

/* ---------- Cloudflare Access ----------
   Access sits in front of /admin* and only lets the listed e-mails through. We still
   verify its signed token here, so the API stays closed even if the Access app is
   switched off or misconfigured. Fails closed: no config = no access. */
let certCache = { at: 0, keys: null };

async function accessKeys(team) {
  if (certCache.keys && Date.now() - certCache.at < 3600e3) return certCache.keys;
  const res = await fetch(`https://${team}.cloudflareaccess.com/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error('certs ' + res.status);
  const { keys } = await res.json();
  certCache = { at: Date.now(), keys };
  return keys;
}

const b64url = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=')), c => c.charCodeAt(0));

export async function verifyAccess(request, env) {
  const url = new URL(request.url);
  // local testing with `wrangler pages dev` only; never honoured on a real host
  if (env.DEV_NO_AUTH === '1' && (url.hostname === 'localhost' || url.hostname === '127.0.0.1')) {
    return { email: 'dev@localhost' };
  }
  if (!env.ACCESS_TEAM || !env.ACCESS_AUD) return null;
  const token = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!token) return null;
  const [h, p, sig] = token.split('.');
  if (!h || !p || !sig) return null;
  try {
    const header = JSON.parse(new TextDecoder().decode(b64url(h)));
    const payload = JSON.parse(new TextDecoder().decode(b64url(p)));
    const jwk = (await accessKeys(env.ACCESS_TEAM)).find(k => k.kid === header.kid);
    if (!jwk || header.alg !== 'RS256') return null;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64url(sig), new TextEncoder().encode(h + '.' + p));
    if (!ok) return null;
    const now = Date.now() / 1000;
    const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!aud.includes(env.ACCESS_AUD) || payload.exp < now) return null;
    if (payload.iss && payload.iss !== `https://${env.ACCESS_TEAM}.cloudflareaccess.com`) return null;
    return { email: payload.email || '' };
  } catch (e) {
    return null;
  }
}

/* ---------- GitHub ---------- */
export function gh(env) {
  const repo = env.GH_REPO;
  const branch = env.GH_BRANCH || 'main';
  if (!repo || !env.GH_TOKEN) throw new Error('GH_REPO / GH_TOKEN are not set');
  const api = async (path, opts = {}) => {
    const res = await fetch(`${env.GH_API || 'https://api.github.com'}/repos/${repo}${path}`, {
      ...opts,
      headers: {
        Authorization: `Bearer ${env.GH_TOKEN}`,
        Accept: opts.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'site-admin',
        ...(opts.body ? { 'Content-Type': 'application/json' } : {}),
      },
    });
    if (!res.ok) {
      const err = new Error(`GitHub ${res.status} on ${path}`);
      err.status = res.status;
      throw err;
    }
    return opts.raw ? res.text() : res.json();
  };

  return {
    repo, branch,
    head: async () => (await api(`/git/ref/heads/${branch}`)).object.sha,
    read: (file, ref = branch) => api(`/contents/${file}?ref=${encodeURIComponent(ref)}`, { raw: true }),
    // one commit with several files, refused (409) if the branch moved since `base`
    commit: async (files, message, base) => {
      const head = await api(`/git/ref/heads/${branch}`).then(r => r.object.sha);
      if (base && base !== head) {
        // someone else committed; only a problem if they touched the same files
        const cmp = await api(`/compare/${base}...${head}`);
        const touched = (cmp.files || []).map(f => f.filename);
        if (Object.keys(files).some(f => touched.includes(f))) {
          const e = new Error('conflict'); e.status = 409; throw e;
        }
      }
      const parent = await api(`/git/commits/${head}`);
      const tree = await api('/git/trees', {
        method: 'POST',
        body: JSON.stringify({
          base_tree: parent.tree.sha,
          tree: Object.entries(files).map(([path, content]) => ({ path, mode: '100644', type: 'blob', content })),
        }),
      });
      const c = await api('/git/commits', { method: 'POST', body: JSON.stringify({ message, tree: tree.sha, parents: [head] }) });
      await api(`/git/refs/heads/${branch}`, { method: 'PATCH', body: JSON.stringify({ sha: c.sha, force: false }) });
      return c.sha;
    },
    history: (dir, n = 20) => api(`/commits?sha=${branch}&path=${encodeURIComponent(dir)}&per_page=${n}`),
    // latest run of the build workflow, to show "updating / done / failed"
    lastBuild: async workflow => {
      const r = await api(`/actions/workflows/${workflow}/runs?branch=${branch}&per_page=1`);
      const run = r.workflow_runs && r.workflow_runs[0];
      return run ? { status: run.status, conclusion: run.conclusion, sha: run.head_sha, at: run.updated_at } : null;
    },
  };
}

export async function body(request) {
  try { return await request.json(); } catch { return null; }
}
