import { codeFor, decode, encode, maxKeyBytes, parseCode, sha256, utf8 } from '../../../pair-protocol.js';

const headers = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff'
};
const now = () => Math.floor(Date.now() / 1000);
const digest = async text => encode(await sha256(utf8.encode(text)));
const random = size => encode(crypto.getRandomValues(new Uint8Array(size)));
const reply = (data, status = 200) => Response.json(data, { status, headers });
const error = status => reply({ error: status }, status);
const empty = () => new Response(null, { status: 204, headers });
const fields = { publish: ['pub', 'exp'], seal: ['eph', 'nonce', 'ct'], fetch: ['token'], cancel: ['token'] };

async function readBody(request, action) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type'))) return null;
  if (!request.body || Number(request.headers.get('content-length')) > 8192) return null;
  // Bound chunked bodies too. Never send parser exceptions to the client or logs.
  const bytes = new Uint8Array(8192);
  let length = 0;
  for await (const chunk of request.body) {
    if (length + chunk.length > bytes.length) return null;
    bytes.set(chunk, length);
    length += chunk.length;
  }
  const body = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, length)));
  const names = ['code', ...fields[action]];
  if (!body || names.length !== Object.keys(body).length || !names.every(k => Object.hasOwn(body, k))) return null;
  return body;
}

async function allowLookup(db, ip, code) {
  const minute = Math.floor(now() / 60);
  const bucket = async name => db.prepare(
    'INSERT INTO pair_limits (bucket,hits,until) VALUES (?,1,?) ' +
    'ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits'
  ).bind(await digest(minute + ':' + name), (minute + 1) * 60);
  const [byIp, byCode] = await db.batch([
    await bucket('ip:' + ip), await bucket('code:' + code),
    db.prepare('DELETE FROM pair_limits WHERE until <= unixepoch()'),
    db.prepare('DELETE FROM pair_sessions WHERE exp <= unixepoch()')
  ]);
  return byIp.results[0].hits <= 30 && byCode.results[0].hits <= 8;
}

// KV is eventually consistent. Write each candidate to a fresh immutable key,
// then atomically select a single live version per code on the D1 primary.
async function commit(kv, statement, code, record) {
  const version = code + ':' + random(16);
  const ttl = Math.max(60, Math.min(600, record.exp - now()));
  await kv.put(version, JSON.stringify(record), { expirationTtl: ttl });
  const won = await statement(version).first();
  if (!won) await discard(kv, version);
  return won;
}

async function discard(kv, version) {
  // D1 already removed reachability. KV expiry covers a failed physical delete.
  try { await kv.delete(version); } catch {}
}

async function publish(db, kv, code, { pub, exp }) {
  if (!Number.isSafeInteger(exp) || exp <= now() || exp > now() + 600) return error(400);
  const bytes = decode(pub, 32);
  if (!bytes.some(Boolean) || await codeFor(bytes) !== code) return error(400);
  const token = random(32);
  const hash = await digest(token);
  await db.prepare('DELETE FROM pair_sessions WHERE exp <= unixepoch()').run();
  const inserted = await commit(kv, version => db.prepare(
    'INSERT INTO pair_sessions (code,token_hash,version,exp) SELECT ?,?,?,? WHERE ? > unixepoch() ' +
    'ON CONFLICT(code) DO NOTHING RETURNING code'
  ).bind(code, hash, version, exp, exp), code, { pub, blob: null, exp });
  return inserted ? reply({ token }) : error(409);
}

async function remove(db, kv, code, hash, version = null) {
  // Cancel either version atomically, even if seal has just won. Fetch must
  // consume exactly the version it read, and only one caller gets the blob.
  const removed = await db.prepare(
    'DELETE FROM pair_sessions WHERE code=? AND token_hash=? AND exp>unixepoch() ' +
    'AND (? IS NULL OR version=?) RETURNING version'
  ).bind(code, hash, version, version).first();
  if (removed) await discard(kv, removed.version);
  return removed;
}

async function handle({ request, env, params }) {
  const db = env.KUI_PAIR_STATE;
  const kv = env.KUI_PAIR;
  const action = params.action?.join('/');
  const lookup = action === 'lookup';
  if (!lookup && !Object.hasOwn(fields, action)) return error(404);
  if (request.method !== (lookup ? 'GET' : 'POST')) return error(405);
  if (!db || !kv) return error(503);
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  if (origin && origin !== url.origin) return error(403);
  if (!lookup && url.search) return error(400);
  const body = lookup ? { code: url.searchParams.get('code') } : await readBody(request, action);
  const code = parseCode(body?.code);
  if (!code) return error(400);
  if (lookup && !await allowLookup(db, request.headers.get('CF-Connecting-IP') || 'local', code)) {
    return error(429);
  }
  if (action === 'publish') return publish(db, kv, code, body);

  const owner = action === 'fetch' || action === 'cancel';
  if (owner) decode(body.token, 32);
  const hash = owner ? await digest(body.token) : null;
  if (action === 'cancel') return await remove(db, kv, code, hash) ? empty() : error(404);
  const session = await db.prepare(
    'SELECT version,sealed,exp FROM pair_sessions WHERE code=? AND exp>unixepoch() ' +
    'AND (? IS NULL OR token_hash=?)'
  ).bind(code, hash, hash).first();
  if (!session) return error(404);
  const { version, sealed, exp } = session;
  if (action === 'fetch' && !sealed) return empty();
  if (action === 'seal' && sealed) return error(409);

  const record = await kv.get(version, 'json');
  if (exp <= now()) return error(404);
  if (!record) {
    // A competing request may have consumed or replaced this exact version
    // between our D1 read and the KV read. Never consume an unseen blob.
    const current = await db.prepare('SELECT version FROM pair_sessions WHERE code=? AND exp>unixepoch()')
      .bind(code).first();
    if (!current) return error(404);
    if (current.version !== version && action === 'seal') return error(409);
    return error(503);
  }
  if (record.exp !== exp) return error(503);
  if (lookup) return reply({ pub: record.pub });
  if (action === 'fetch') {
    return await remove(db, kv, code, hash, version) ? reply(record.blob) : error(404);
  }

  const { eph, nonce, ct } = body;
  if (!decode(eph, 32).some(Boolean)) return error(400);
  decode(nonce, 12);
  decode(ct, 17, maxKeyBytes + 16);
  const won = await commit(kv, next => db.prepare(
    'UPDATE pair_sessions SET version=?,sealed=1 WHERE code=? AND version=? ' +
    'AND sealed=0 AND exp>unixepoch() RETURNING code'
  ).bind(next, code, version), code, { pub: record.pub, blob: { eph, nonce, ct }, exp });
  if (!won) return error(409);
  await discard(kv, version);
  return empty();
}

export async function onRequest(context) {
  try {
    return await handle(context);
  } catch (e) {
    if (e instanceof SyntaxError || e instanceof TypeError || e.name === 'InvalidCharacterError') return error(400);
    return error(503);
  }
}
