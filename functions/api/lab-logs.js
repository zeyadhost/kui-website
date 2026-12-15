// The existing preview and production KV bindings are separate. Pairing uses
// opaque base64url version keys, which cannot contain this prefix's colons.
const prefix = 'lab:boot:v1:';
const ttl = 86400;
const maxBytes = 60 * 1024;
const tokenFormat = /^[A-Za-z0-9_-]{32,64}$/;
const headers = {
  'Cache-Control': 'no-store, private',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'"
};
const fail = status => Response.json({ error: status }, { status, headers });

async function authenticated(request, secret) {
  const value = request.headers.get('authorization') || '';
  if (!value.startsWith('Bearer ') || !tokenFormat.test(value.slice(7))) return false;
  const hash = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  const [a, b] = await Promise.all([hash(secret), hash(value.slice(7))]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function save(request, kv, secret) {
  const build = request.headers.get('x-kui-build') || '';
  if (!/^[0-9a-f]{40}$/.test(build)) return fail(400);
  if (!/^text\/plain(?:;\s*charset=utf-8)?$/i.test(request.headers.get('content-type'))) return fail(415);
  if (!request.body) return fail(400);
  if (Number(request.headers.get('content-length')) > maxBytes) return fail(413);
  const buf = new Uint8Array(maxBytes);
  let size = 0;
  for await (const chunk of request.body) {
    if (size + chunk.byteLength > maxBytes) return fail(413);
    buf.set(chunk, size);
    size += chunk.byteLength;
  }
  if (!size || buf.subarray(0, size).some(b => b !== 10 && (b < 32 || b > 126))) return fail(400);
  const log = new TextDecoder().decode(buf.subarray(0, size));
  // The guest sanitizes at capture time. Reject obvious leaks as a second guard.
  if (!log.trim() || log.includes(secret) || /\b(?:authorization|bearer)\b|\b(?:ssid|bssid|passphrase|password|[as]?nonce|[pg]tk|pmk|psk)\s*[:=]|\b(?:[\da-f]{2}[:-]){5}[\da-f]{2}\b/i.test(log)) {
    return fail(400);
  }
  const now = Date.now();
  const timestamp = new Date(now).toISOString();
  // KV lists lexically. Distinct keys also avoid overwriting simultaneous boots.
  const name = prefix + String(9999999999999 - now).padStart(13, '0') + ':' + crypto.randomUUID();
  await kv.put(name, JSON.stringify({ timestamp, build, log }), { expirationTtl: ttl });
  return Response.json({ timestamp, build }, { status: 201, headers });
}

async function latest(params, kv) {
  const n = params.get('limit') ?? '1';
  if (!/^(?:[1-9]|1[0-9]|20)$/.test(n) || params.size > 1 || (params.size && !params.has('limit'))) {
    return fail(400);
  }
  const entries = [];
  let cursor;
  // A list can briefly contain expired keys. Bound both lookups and pages.
  for (let i = 0; i < 3 && entries.length < Number(n); i++) {
    const page = await kv.list({ prefix, limit: Number(n) - entries.length, cursor });
    const records = await Promise.all(page.keys.map(k => kv.get(k.name, 'json')));
    entries.push(...records.filter(Boolean));
    if (page.list_complete || !page.cursor) break;
    cursor = page.cursor;
  }
  return Response.json(entries, { headers });
}

export async function onRequest({ request, env }) {
  try {
    const secret = env.KUI_LOG_TOKEN;
    if (!env.KUI_PAIR || typeof secret !== 'string' || !tokenFormat.test(secret)) return fail(503);
    if (!await authenticated(request, secret)) return fail(401);
    const url = new URL(request.url);
    if (request.method === 'GET') return await latest(url.searchParams, env.KUI_PAIR);
    if (request.method !== 'POST') return fail(405);
    if (url.search) return fail(400);
    return await save(request, env.KUI_PAIR, secret);
  } catch {
    return fail(503);
  }
}
