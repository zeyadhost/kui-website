// Node 22+ and a local Wrangler Pages server with fresh KV and D1 (see DEPLOY.md).
import assert from 'node:assert/strict';
import { createDecipheriv, createHash, createPrivateKey, createPublicKey, diffieHellman, hkdfSync } from 'node:crypto';
import { mock } from 'node:test';
import { codeFor, decode, parseCode, utf8 } from '../pair-protocol.js';
import { encryptKey, verifyGuest } from '../pair-crypto.js';

const origin = 'http://127.0.0.1:8788';
const code = '6069S5G3';
const pub = 'hSDwCYkwp1R0i33ctD73Wg2_Og0mOBr066SpjqqbTmo';
const text = 'kui-pair-test-only';
const expected = {
  eph: '3p7bfXt9wbTTW2HC7OQ1Nz-DQ8hbeGdNrfx-FG-IK08',
  nonce: 'AAECAwQFBgcICQoL',
  ct: 'GTvDGDaa6UKLHF2lgIgCJ3vGtBzcK5dDG04P6nqPj9WnxQ'
};
const raw = value => Buffer.from(value, 'base64url');
const now = () => Math.floor(Date.now() / 1000);

// RFC 7748 section 6.1. Alice is the guest, Bob the phone. Only the test
// process fixes Web Crypto randomness. The page has no test or debug mode.
const pkcs8 = hex => Buffer.from('302e020100300506032b656e04220420' + hex, 'hex');
const alice = pkcs8('77076d0a7318a57d3c16c17251b26645df4c2f87ebc0992ab177fba51db92c2a');
const bob = pkcs8('5dab087e624a8a4b79e17f8b83800ee66f3bb1292618b6fd1c2f8b27ff88e0eb');
async function fixedSeal(guest) {
  const privateKey = await crypto.subtle.importKey('pkcs8', bob, 'X25519', false, ['deriveBits']);
  const publicKey = await crypto.subtle.importKey('raw', raw(expected.eph), 'X25519', true, []);
  mock.method(crypto.subtle, 'generateKey', async () => ({ privateKey, publicKey }));
  mock.method(crypto, 'getRandomValues', iv => {
    assert.equal(iv.length, 12);
    iv.set(raw(expected.nonce));
    return iv;
  });
  const plaintext = utf8.encode(text);
  try {
    const message = await encryptKey(code, guest, plaintext);
    assert(plaintext.every(byte => byte === 0));
    return message;
  } finally {
    mock.restoreAll();
  }
}

// Verify independently with the guest's private key and Node's native crypto.
function decrypt(blob) {
  const shared = diffieHellman({
    privateKey: createPrivateKey({ key: alice, format: 'der', type: 'pkcs8' }),
    publicKey: createPublicKey({
      key: Buffer.concat([Buffer.from('302a300506032b656e032100', 'hex'), raw(blob.eph)]),
      format: 'der', type: 'spki'
    })
  });
  const salt = createHash('sha256').update(code).digest();
  const key = hkdfSync('sha256', shared, salt, 'kui-openui-key-v1', 32);
  const aes = createDecipheriv('aes-256-gcm', key, raw(blob.nonce));
  const ct = raw(blob.ct);
  aes.setAAD(Buffer.from(code));
  aes.setAuthTag(ct.subarray(-16));
  return Buffer.concat([aes.update(ct.subarray(0, -16)), aes.final()]);
}

async function call(action, data, statuses, extra = {}) {
  const lookup = action === 'lookup';
  const path = '/api/pair/' + action + (lookup ? '?code=' + data.code : '');
  const response = await fetch(origin + path, {
    method: lookup ? 'GET' : 'POST',
    headers: { 'Content-Type': 'application/json', ...extra },
    body: lookup ? undefined : JSON.stringify(data),
    redirect: 'error'
  });
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert([statuses].flat().includes(response.status), action + ' returned ' + response.status);
  if (response.status === 200) return response.json();
  await response.body?.cancel();
  return response.status;
}

const page = await fetch(origin + '/pair');
assert.equal(page.status, 200);
assert.equal(page.headers.get('Cache-Control'), 'no-store');
const csp = page.headers.get('Content-Security-Policy');
for (const directive of ['script-src', 'connect-src', 'font-src', 'style-src']) {
  assert(csp.split(';').map(s => s.trim()).includes(directive + " 'self'"));
}
assert(csp.includes("frame-ancestors 'none'") && csp.includes("form-action 'none'"));
for (const [path, status] of [['publish', 405], ['unknown/nested', 404]]) {
  const response = await fetch(origin + '/api/pair/' + path);
  assert.equal(response.status, status);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
}
assert.equal(parseCode('6069-S5G3'), code);
assert.equal(await codeFor(decode(pub, 32)), code);
await assert.rejects(verifyGuest('00000000', pub));
const offer = { code, pub, exp: now() + 500 };
await call('publish', { ...offer, code: '00000000' }, 400);
await call('publish', { ...offer, exp: now() - 1 }, 400);
await call('publish', { ...offer, exp: now() + 610 }, 400);
await call('publish', { ...offer, pub: pub + '=' }, 400);
await call('publish', { ...offer, extra: true }, 400);
await call('publish', offer, 403, { Origin: 'https://example.invalid' });
await call('publish', { ...offer, pub: 'a'.repeat(8200) }, 400);
console.log('PASS  CSP, no-store, mismatch on both sides, input bounds, origin and expiry checks');

const { token } = await call('publish', offer, 200);
assert.equal(decode(token, 32).length, 32);
const owner = { code, token };
const wrong = { code, token: pub };
await call('publish', offer, 409);
await call('fetch', owner, 204);
const lookup = await call('lookup', { code }, 200);
assert.deepEqual(lookup, { pub });
const packet = await fixedSeal(await verifyGuest(code, lookup.pub));
assert.deepEqual(packet, { code, ...expected });
await call('seal', { ...packet, nonce: 'AA' }, 400);
await call('seal', { ...packet, ct: 'AA' }, 400);
await call('seal', { ...packet, eph: 'AA' }, 400);
await call('seal', packet, 204);
await call('seal', packet, 409);
await call('fetch', wrong, 404);
await call('cancel', wrong, 404);
const blob = await call('fetch', owner, 200);
assert.deepEqual(blob, expected);
assert.deepEqual(decrypt(blob), Buffer.from(text));
assert.throws(() => decrypt({ ...blob, ct: 'A' + blob.ct.slice(1) }));
await call('fetch', owner, 404);
await call('lookup', { code }, 404);
console.log('PASS  publish, lookup, fixed X25519/HKDF/AES-GCM vector, single delivery, wrong token and tamper rejection');

const race = (action, data, statuses) => Promise.all(Array.from({ length: 5 }, () => call(action, data, statuses)));
const offers = await race('publish', offer, [200, 409]);
assert.equal(offers.filter(x => x !== 409).length, 1);
const next = { code, ...offers.find(x => x !== 409) };
await call('fetch', owner, 404);
assert.equal((await race('seal', packet, [204, 409])).filter(x => x === 204).length, 1);
const replies = await race('fetch', next, [200, 404]);
assert.equal(replies.filter(x => x !== 404).length, 1);
assert.deepEqual(replies.find(x => x !== 404), expected);
const cancelled = { code, ...await call('publish', offer, 200) };
await Promise.all([call('seal', packet, [204, 404, 409]), call('cancel', cancelled, 204)]);
await call('fetch', cancelled, 404);
await call('lookup', { code }, 404);
const sealed = { code, ...await call('publish', offer, 200) };
await call('seal', packet, 204);
await call('cancel', sealed, 204);
await call('cancel', sealed, 404);
await call('fetch', sealed, 404);
console.log('PASS  five-way publish, seal and fetch races, stale token, concurrent cancellation');

const exp = now() + 2;
const expired = { code, ...await call('publish', { ...offer, exp }, 200) };
await call('seal', packet, 204);
await new Promise(resolve => setTimeout(resolve, Math.max(0, exp * 1000 - Date.now() + 100)));
await call('fetch', expired, 404);
await call('lookup', { code }, 404);
await call('cancel', expired, 404);
console.log('PASS  live expiry before the minimum physical KV TTL');

// A fixed window can roll over once during the checks.
async function limited(count, getCode) {
  for (let i = 0; i < count; i++) {
    if (await call('lookup', { code: getCode(i) }, [404, 429]) === 429) return;
  }
  assert.fail('lookup limit was not enforced');
}
await limited(17, () => '00000000');
await call('lookup', { code: '00000001' }, 404);
await limited(61, i => String(10000000 + i));
console.log('PASS  separate per-code and per-IP lookup limits');
