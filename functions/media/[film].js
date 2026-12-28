// Pages can return the whole asset for a Range request. Chromium then
// treats the film as a live stream and can't seek. Wrangler also omits
// Content-Length locally, so keep the two encoded file lengths here.
const lengths = {
  'kui-v0.4.0-720p.mp4': 9768732,
  'kui-v0.4.0-1080p.mp4': 25279993,
};

export async function onRequest({ request, params, next }) {
  const asset = await next();
  if (asset.status !== 200 || !Object.hasOwn(lengths, params.film)) return asset;

  const headers = new Headers(asset.headers);
  const size = Number(headers.get('Content-Length')) || lengths[params.film];
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'public, max-age=86400');
  const range = request.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/i);
  const validator = request.headers.get('If-Range');
  if (request.method !== 'GET' || !range || !(range[1] || range[2]) ||
      (validator && validator !== headers.get('ETag'))) {
    return new Response(asset.body, { headers });
  }

  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) {
    await asset.body.cancel();
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + size } });
  }

  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
  if (start === 0 && end === size - 1 && headers.has('Content-Length')) {
    return new Response(asset.body, { status: 206, headers });
  }

  // Discard the prefix a chunk at a time, stopping as soon as the requested
  // interval ends. FixedLengthStream lets Workers set the exact wire length.
  let offset = 0;
  const slice = new TransformStream({
    transform(chunk, controller) {
      const from = Math.max(0, start - offset);
      const to = Math.min(chunk.length, end + 1 - offset);
      if (to > from) controller.enqueue(chunk.subarray(from, to));
      offset += chunk.length;
      if (offset > end) controller.terminate();
    },
  });
  const { readable, writable } = new FixedLengthStream(end - start + 1);
  // A new seek cancels the previous response. Stream errors also propagate to the reader.
  asset.body.pipeThrough(slice).pipeTo(writable).catch(() => {});
  headers.delete('Content-Length');
  return new Response(readable, { status: 206, headers });
}
