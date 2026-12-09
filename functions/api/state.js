// Guardado en la nube del panel (Cloudflare Pages Function + KV "BOTIN").
// GET  /api/state  -> { state, rev }   (lectura pública)
// PUT  /api/state  -> { state }   (sin clave: el acceso a la libreta es el candado, 5 toques al farol)
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } });
// Permite que el archivo HTML abierto desde la computadora (file://) también guarde y lea.
export const onRequestOptions = () => new Response(null, { status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, PUT, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
export async function onRequestGet({ env }) {
  const d = (await env.BOTIN.get('data', { type: 'json' })) || {};
  return J({ state: d.state || null, rev: d.rev || null });
}
export async function onRequestPut({ request, env }) {
  let b;
  try { const t = await request.text(); if (t.length > 300000) return J({ error: 'grande' }, 413); b = JSON.parse(t); }
  catch (e) { return J({ error: 'json' }, 400); }
  const st = b && b.state;
  if (!st || !Array.isArray(st.chests) || !st.wheel || !Array.isArray(st.wheel.items)) return J({ error: 'estado' }, 400);
  const d = {};
  d.state = st; d.rev = Date.now().toString(36) + '-' + crypto.randomUUID().slice(0, 6); d.at = new Date().toISOString();
  await env.BOTIN.put('data', JSON.stringify(d));
  return J({ ok: true, rev: d.rev });
}
