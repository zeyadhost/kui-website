import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { onRequest } from '../functions/api/lab-logs.js';

assert(JSON.parse(readFileSync('_routes.json')).include.includes('/api/lab-logs'));
const secret = randomBytes(32).toString('base64url');
const store = new Map([['unrelated', 'pairing']]);
const env = { KUI_LOG_TOKEN: secret, KUI_PAIR: {
  async put(k, v, opts) {
    assert.equal(opts.expirationTtl, 86400);
    assert(!k.includes(secret) && !v.includes(secret));
    assert(!store.has(k));
    store.set(k, v);
  },
  async list({prefix,limit,cursor}) {
    const names = Array.from(store.keys()).filter(k => k.startsWith(prefix)).sort();
    const start = Number(cursor || 0);
    const keys = names.slice(start,start+limit).map(name => ({name}));
    return {keys, list_complete:start+limit >= names.length,cursor:String(start+limit)};
  },
  async get(k) { return JSON.parse(store.get(k)); }
}};
const build = 'a'.repeat(40);
async function call(status, body, query = '', headers = {}, bindings = env, method = body === undefined ? 'GET' : 'POST') {
  const request = new Request('https://local.test/api/lab-logs'+query, {
    method, body, duplex:'half', headers: {
      authorization:'Bearer '+secret, 'content-type':'text/plain', 'x-kui-build':build, ...headers
    }
  });
  const r = await onRequest({request,env:bindings});
  assert.equal(r.status,status);
  assert.match(r.headers.get('cache-control'), /no-store/);
  const text = await r.text();
  assert(!text.includes(secret));
  return JSON.parse(text);
}
await call(503,undefined,'',{}, {});
await call(401,undefined,'',{authorization:''});
await call(401,'deny','',{authorization:'Bearer '+randomBytes(32).toString('hex')});
await call(405,undefined,'',{},env,'DELETE');
await call(415,'log','',{'content-type':'application/json'});
await call(400,'log','',{'x-kui-build':'main'});
for (const val of ['0','21','1.1','-4','2&limit=3']) await call(400,undefined,'?limit='+val);
for (const body of ['', 'a\0b', 'BSSID=hidden', 'passphrase: example', secret, '02:00:00:00:00:01']) await call(400,body);
await call(413,new ReadableStream({start(c){ c.enqueue(new Uint8Array(61440)); c.enqueue(new Uint8Array(1)); c.close(); }}));
assert.deepEqual(await call(200),[]);
const clock=Date.now;
try {
  let now=clock();
  Date.now=()=>now;
  await call(201,'a'.repeat(61440));
  await call(201,'wifi: first');
  now++;
  const log='wifi: CCMP group installed\nwifi: [redacted]\n';
  const receipt = await call(201,log);
  assert.deepEqual(await call(200),[{...receipt,log}]);
  assert.equal((await call(200,undefined,'?limit=2')).length,2);
  assert.equal((await call(200,undefined,'?limit=20')).length,3);
} finally { Date.now=clock; }
assert.equal(store.get('unrelated'),'pairing');
await call(503,'log','',{}, {...env,KUI_PAIR:{put(){throw Error('failure');}}});
console.log('Lab log authorization, size, privacy, ordering, expiry and storage errors passed');
