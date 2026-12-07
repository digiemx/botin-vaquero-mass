// Guardado en la nube del panel (Cloudflare Pages Function + KV "BOTIN").
// GET  /api/state  -> { state, rev, hasKey }   (lectura pública)
// PUT  /api/state  -> { key, state }           (la primera clave que llega queda registrada; después se exige)
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
async function sha(t) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export async function onRequestGet({ env }) {
  const d = (await env.BOTIN.get('data', { type: 'json' })) || {};
  return J({ state: d.state || null, rev: d.rev || null, hasKey: !!d.hash });
}
export async function onRequestPut({ request, env }) {
  let b;
  try { const t = await request.text(); if (t.length > 300000) return J({ error: 'grande' }, 413); b = JSON.parse(t); }
  catch (e) { return J({ error: 'json' }, 400); }
  const key = String((b && b.key) || ''), st = b && b.state;
  if (!st || !Array.isArray(st.chests) || !st.wheel || !Array.isArray(st.wheel.items)) return J({ error: 'estado' }, 400);
  const d = (await env.BOTIN.get('data', { type: 'json' })) || {};
  if (!d.hash) {
    if (key.length < 6) return J({ error: 'clave corta' }, 400);
    d.salt = crypto.randomUUID(); d.hash = await sha(d.salt + key);
  } else if ((await sha(d.salt + key)) !== d.hash) {
    await new Promise(r => setTimeout(r, 800));
    return J({ error: 'clave' }, 403);
  }
  d.state = st; d.rev = Date.now().toString(36) + '-' + crypto.randomUUID().slice(0, 6); d.at = new Date().toISOString();
  await env.BOTIN.put('data', JSON.stringify(d));
  return J({ ok: true, rev: d.rev });
}
