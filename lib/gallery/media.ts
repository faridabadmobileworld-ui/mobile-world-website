import 'server-only';
import { get, head } from '@vercel/blob';
import { matchesHeader, mediaLocation, uploadFormat } from './media-rules';

export async function verifyMedia(src: string): Promise<boolean> {
  const media = mediaLocation(src);
  if (!media) return false;
  try {
    const file = await get(media.path, {
      access: 'private', useCache: false,
      headers: { Range: 'bytes=0-31', 'accept-encoding': 'identity' },
    });
    if (!file?.stream) return false;
    const reader = file.stream.getReader();
    try {
      if (file.blob.pathname !== media.path || file.blob.contentType !== media.type) return false;
      // @vercel/blob 2.8.1 reports 200 even for 206. blob.size is only the
      // response length. Validate the whole object using the origin's total.
      const range = file.headers.get('content-range');
      const match = range?.match(/^bytes 0-(\d+)\/(\d+|\*)$/i);
      if (range !== null && !match) return false;
      let total: number;
      if (match && match[2] !== '*') {
        total = Number(match[2]);
      } else {
        // Range was ignored or its total is unknown. Do not trust a tiny
        // Content-Length as proof that the original file fits the limit.
        const info = await head(media.path);
        if (info.pathname !== media.path || info.contentType !== media.type ||
            (info.etag && file.blob.etag && info.etag !== file.blob.etag)) return false;
        total = info.size;
      }
      if (!uploadFormat(media.type, total)) return false;
      const expected = Math.min(32, total);
      if (match && Number(match[1]) !== expected - 1) return false;
      const length = file.headers.get('content-length');
      if (length !== null && !/^\d+$/.test(length)) return false;
      const responseSize = length === null ? file.blob.size : Number(length);
      // For a chunked stream the SDK returns zero without a Content-Length.
      const chunked = length === null && responseSize === 0;
      const fullBody = !match && responseSize === total;
      if (!chunked && !fullBody && responseSize !== expected) return false;

      // Even if the origin streams the entire video, only keep its prefix.
      const prefix = new Uint8Array(expected);
      let offset = 0;
      while (offset < prefix.length) {
        const chunk = await reader.read();
        if (chunk.done) return false;
        const part = chunk.value.subarray(0, prefix.length - offset);
        prefix.set(part, offset);
        offset += part.length;
      }
      return matchesHeader(media.type, prefix);
    } finally {
      await reader.cancel();
    }
  } catch {
    return false;
  }
}
