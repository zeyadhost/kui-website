// Run against local Wrangler or pass an automatic Pages preview URL.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const base = process.argv[2] || 'http://127.0.0.1:8788/';
for (const name of ['kui-v0.4.0-720p.mp4', 'kui-v0.4.0-1080p.mp4']) {
  const file = await readFile(new URL('../media/' + name, import.meta.url));
  const url = new URL('/media/' + name, base);
  const size = file.length;
  assert(size < 25 * 1024 * 1024);
  assert(file.indexOf('moov') > 0 && file.indexOf('moov') < file.indexOf('mdat'));
  const head = await fetch(url, { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(head.headers.get('content-type'), 'video/mp4');
  assert.equal(head.headers.get('accept-ranges'), 'bytes');
  for (const [range, start, end] of [
    ['0-1', 0, 1],
    ['100000-100015', 100000, 100015],
    ['-128', size - 128, size - 1],
    [(size - 32) + '-', size - 32, size - 1],
    [(size - 10) + '-' + size, size - 10, size - 1],
  ]) {
    const res = await fetch(url, { headers: { Range: 'bytes=' + range } });
    assert.equal(res.status, 206);
    assert.equal(res.headers.get('content-range'), 'bytes ' + start + '-' + end + '/' + size);
    assert.equal(Number(res.headers.get('content-length')), end - start + 1);
    assert.deepEqual(Buffer.from(await res.arrayBuffer()), file.subarray(start, end + 1));
  }
  const pastEnd = await fetch(url, { headers: { Range: 'bytes=' + size + '-' } });
  assert.equal(pastEnd.status, 416);
  assert.equal(pastEnd.headers.get('content-range'), 'bytes */' + size);
  const full = await fetch(url);
  assert.equal(full.status, 200);
  assert(file.equals(Buffer.from(await full.arrayBuffer())));
  console.log('PASS', name, size, 'bytes, fast start, HEAD, five byte ranges, 416 and full download');
}
