import { encryptKey, verifyGuest } from './pair-crypto.js';
import { maxKeyBytes, parseCode, utf8 } from './pair-protocol.js';

const find = selector => document.querySelector(selector);
const check = find('#check');
const send = find('#send');
const input = find('#code');
const key = find('#key');
const title = find('h1');
const intro = find('#intro');
const first = intro.textContent;
const error = find('#error');
const again = find('#again');
const change = find('#send .change');
const verified = find('#verified');
let guest;
let active;

function clear() {
  active?.abort();
  active = null;
  guest = null;
  input.value = key.value = verified.textContent = error.textContent = '';
  key.disabled = true;
  input.disabled = change.disabled = false;
  for (const button of document.querySelectorAll('.primary')) button.disabled = false;
  check.querySelector('.primary').textContent = 'Check code';
  send.querySelector('.primary').textContent = 'Encrypt and send';
}

function start(focus = true) {
  clear();
  find('#step').textContent = '1 of 2';
  title.textContent = 'Pair with kui';
  intro.textContent = first;
  check.hidden = false;
  send.hidden = again.hidden = true;
  if (focus) input.focus();
}

function complete() {
  clear();
  check.hidden = send.hidden = true;
  again.hidden = false;
  find('#step').textContent = '2 of 2';
  title.textContent = 'Key sent';
  intro.textContent = 'Check your kui screen to confirm it received the key. You can close this tab.';
  title.focus();
}

function begin(form, label) {
  error.textContent = '';
  const button = form.querySelector('.primary');
  button.disabled = true;
  button.textContent = label;
  active = new AbortController();
  return active;
}

function request(path, task, body) {
  const timer = setTimeout(() => task.abort(), 15000);
  return fetch('/api/pair/' + path, {
    method: body ? 'POST' : 'GET',
    body: body && JSON.stringify(body),
    headers: body && { 'Content-Type': 'application/json' },
    cache: 'no-store', credentials: 'omit', redirect: 'error', signal: task.signal
  }).finally(() => clearTimeout(timer));
}

check.addEventListener('submit', async event => {
  event.preventDefault();
  if (active) return;
  const code = parseCode(input.value.trim().toUpperCase());
  if (!code) {
    error.textContent = 'Enter all eight characters, with or without the dash.';
    input.focus();
    return;
  }
  input.disabled = true;
  const task = begin(check, 'Checking code…');
  let message = 'Couldn’t reach the relay. Check your connection and try again.';
  try {
    const response = await request('lookup?code=' + code, task);
    if (response.status === 404) message = 'Code not found or expired. Check the code on your kui screen.';
    if (response.status === 429) message = 'Too many checks. Wait a minute and try again.';
    if (response.status !== 200) throw new Error();
    const { pub } = await response.json();
    message = 'The public key doesn’t match your code. Start a new pairing on kui.';
    const publicKey = await verifyGuest(code, pub);
    if (task !== active) return;
    clear();
    guest = { code, publicKey };
    check.hidden = true;
    find('#step').textContent = '2 of 2';
    title.textContent = 'Send your key';
    intro.textContent = 'Check that this code matches the one on your kui screen.';
    verified.textContent = code.slice(0, 4) + '-' + code.slice(4);
    send.hidden = key.disabled = false;
    key.focus();
  } catch (exception) {
    if (task !== active) return;
    start();
    error.textContent = exception.name === 'NotSupportedError'
      ? 'This browser can’t use X25519. Try an updated browser.' : message;
  }
});

send.addEventListener('submit', async event => {
  event.preventDefault();
  if (!guest || active) return;
  const bytes = utf8.encode(key.value);
  key.value = '';
  if (!bytes.length || bytes.length > maxKeyBytes) {
    bytes.fill(0);
    error.textContent = 'Check the length of your key and paste it again.';
    key.focus();
    return;
  }
  key.disabled = change.disabled = true;
  const task = begin(send, 'Encrypting…');
  let message = 'This phone couldn’t encrypt the key. Start a new pairing on kui.';
  try {
    const blob = await encryptKey(guest.code, guest.publicKey, bytes);
    if (task !== active) return;
    send.querySelector('.primary').textContent = 'Sending…';
    message = 'Couldn’t confirm delivery. Check your kui screen before trying again.';
    const response = await request('seal', task, blob);
    if (task !== active) return;
    if (response.status === 404) message = 'The code expired. Start a new pairing on kui.';
    if (response.status === 409) message = 'This code was already used. Start a new pairing on kui.';
    if (response.status !== 204) throw new Error();
    complete();
  } catch {
    if (task !== active) return;
    start();
    error.textContent = message;
  } finally {
    bytes.fill(0);
  }
});

change.addEventListener('click', () => start());
again.addEventListener('click', () => start());
window.addEventListener('pagehide', () => start(false));
window.addEventListener('pageshow', event => { if (event.persisted) start(false); });
if (window.isSecureContext && crypto.subtle) start(false);
else error.textContent = 'Open this page over HTTPS to pair securely.';
