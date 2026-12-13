import { codeFor, decode, encode, maxKeyBytes, sha256, utf8 } from './pair-protocol.js';

export async function verifyGuest(code, pub) {
  const bytes = decode(pub, 32);
  if (await codeFor(bytes) !== code) throw new Error('Code mismatch');
  return crypto.subtle.importKey('raw', bytes, 'X25519', false, []);
}

// The caller owns the plaintext buffer and clears it even on failure.
export async function encryptKey(code, guest, plaintext) {
  if (!plaintext.length || plaintext.length > maxKeyBytes) throw new RangeError();
  const ephemeral = await crypto.subtle.generateKey('X25519', false, ['deriveBits']);
  const shared = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'X25519', public: guest }, ephemeral.privateKey, 256
  ));
  const aad = utf8.encode(code);
  try {
    if (!shared.some(Boolean)) throw new Error('Invalid public key');
    const ikm = await crypto.subtle.importKey('raw', shared, 'HKDF', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({
      name: 'HKDF', hash: 'SHA-256', salt: await sha256(aad), info: utf8.encode('kui-openui-key-v1')
    }, ikm, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv, additionalData: aad, tagLength: 128 }, key, plaintext
    );
    const eph = await crypto.subtle.exportKey('raw', ephemeral.publicKey);
    return { code, eph: encode(eph), nonce: encode(iv), ct: encode(ct) };
  } finally {
    shared.fill(0);
    plaintext.fill(0);
  }
}
