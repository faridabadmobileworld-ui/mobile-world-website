import 'server-only';
import { get, head } from '@vercel/blob';
import { matchesHeader, mediaLocation, uploadFormat } from './media-rules';

export async function verifyMedia(src: string): Promise<boolean> {
  const media = mediaLocation(src);
  if (!media) return false;
  try {
    const info = await head(media.path);
    if (info.pathname !== media.path || info.contentType !== media.type ||
        !uploadFormat(media.type, info.size)) return false;
    const file = await get(media.path, {
      access: 'private', useCache: false,
      headers: { Range: 'bytes=0-31', 'accept-encoding': 'identity' },
    });
    if (!file?.stream || file.blob.contentType !== media.type) {
      await file?.stream?.cancel();
      return false;
    }
    // Some storage gateways ignore Range. Never buffer an entire video.
    const reader = file.stream.getReader();
    const prefix = new Uint8Array(32);
    let offset = 0;
    try {
      while (offset < prefix.length) {
        const chunk = await reader.read();
        if (chunk.done) break;
        const part = chunk.value.subarray(0, prefix.length - offset);
        prefix.set(part, offset);
        offset += part.length;
      }
    } finally {
      await reader.cancel();
    }
    return matchesHeader(media.type, prefix.subarray(0, offset));
  } catch {
    return false;
  }
}
