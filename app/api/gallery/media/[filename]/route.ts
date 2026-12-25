import { BlobNotFoundError, get, head } from '@vercel/blob';
import { requireOwnerAccess } from '@/app/spin-admin-actions';
import { mediaLocation, uploadFormat } from '@/lib/gallery/media-rules';
import { isPublishedMedia } from '@/lib/gallery/store';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
type Context = { params: Promise<{ filename: string }> };

function byteRange(value: string, size: number) {
  const m = /^bytes=(\d*)-(\d*)$/i.exec(value);
  if (!m || (!m[1] && !m[2])) return null;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  return start <= end ? { start, end } : null;
}

async function serve(request: Request, context: Context) {
  const src = '/api/gallery/media/' + (await context.params).filename;
  const media = mediaLocation(src);
  // A post can be withdrawn or saved as a draft at any time.
  const headers = new Headers({
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; sandbox",
  });
  const empty = (status: number) => new Response(null, { status, headers });
  if (!media) return empty(404);
  try {
    if (!(await isPublishedMedia(src))) {
      // No login/setup UI here. A guest without a session needs no owner lookup.
      try { await requireOwnerAccess(); } catch { return empty(404); }
    }
    const requested = request.headers.get('range');
    const requestHeaders: Record<string, string> = { 'accept-encoding': 'identity' };
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Content-Type', media.type);
    let partial: string | undefined;
    if (request.method === 'HEAD' || requested) {
      const info = await head(media.path);
      if (info.pathname !== media.path || info.contentType !== media.type ||
          !uploadFormat(media.type, info.size)) return empty(404);
      if (request.method === 'HEAD') {
        headers.set('Content-Length', String(info.size));
        return empty(200);
      }
      if (requested) {
        const range = byteRange(requested, info.size);
        if (!range) {
          headers.set('Content-Range', 'bytes */' + info.size);
          return empty(416);
        }
        const { start, end } = range;
        requestHeaders.Range = 'bytes=' + start + '-' + end;
        partial = 'bytes ' + start + '-' + end + '/' + info.size;
      }
    }
    const file = await get(media.path, {
      access: 'private', headers: requestHeaders, abortSignal: request.signal,
    });
    if (!file?.stream) return empty(404);
    if (file.blob.contentType !== media.type || !uploadFormat(media.type, file.blob.size)) {
      await file.stream.cancel();
      return empty(404);
    }
    // Blob SDK reports 200 even for 206. Read the origin's Content-Range.
    const returnedRange = file.headers.get('content-range');
    if (returnedRange && returnedRange !== partial) {
      await file.stream.cancel();
      return empty(502);
    }
    if (returnedRange) headers.set('Content-Range', returnedRange);
    headers.set('Content-Length', String(file.blob.size));
    return new Response(file.stream, { status: returnedRange ? 206 : 200, headers });
  } catch (error) {
    return empty(error instanceof BlobNotFoundError ? 404 : 503);
  }
}

export { serve as GET, serve as HEAD };
