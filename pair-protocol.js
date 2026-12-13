// Shared by the phone and Pages Functions. The hyphen is for display only.
const alphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
export const maxKeyBytes = 4096;
export const utf8 = new TextEncoder();

export function parseCode(value) {
  if (typeof value !== 'string' || !/^[0-9A-HJKMNP-TV-Z]{4}-?[0-9A-HJKMNP-TV-Z]{4}$/.test(value)) return null;
  return value.replace('-', '');
}

export function encode(bytes) {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
}

export function decode(text, min, max = min) {
  if (typeof text !== 'string' || !/^[\w-]+$/.test(text)) throw new TypeError();
  const bytes = Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
  if (bytes.length < min || bytes.length > max || encode(bytes) !== text) throw new TypeError();
  return bytes;
}

export const sha256 = bytes => crypto.subtle.digest('SHA-256', bytes);

export async function codeFor(pub) {
  const digest = new Uint8Array(await sha256(pub));
  // The first five digest bytes are exactly eight big-endian Crockford digits.
  let code = '';
  for (let i = 0; i < 40; i += 5) {
    const offset = i >> 3;
    const pair = (digest[offset] << 8) | digest[offset + 1];
    code += alphabet[(pair >> (11 - (i % 8))) & 31];
  }
  return code;
}
