import { randomUUID } from 'node:crypto';
import { generateClientTokenFromReadWriteToken } from '@vercel/blob/client';
import { requireOwnerAccess } from '@/app/spin-admin-actions';
import { uploadFormat } from '@/lib/gallery/media-rules';

export const runtime = 'nodejs';
const headers = { 'Cache-Control': 'private, no-store' };
const reject = (status: number) => new Response(null, { status, headers });

// The file goes straight to private Blob storage. Only the owner may request
// a short-lived write token for one new file. No user-supplied Blob paths.
export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  const expected = request.headers.get('host') || new URL(request.url).host;
  if ((site && site !== 'same-origin') || !origin ||
      (origin !== 'https://' + expected && (process.env.VERCEL || origin !== 'http://' + expected))) {
    return reject(403);
  }
  try { await requireOwnerAccess(); } catch { return reject(401); }
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reject(415);
  if (Number(request.headers.get('content-length')) > 1024) return reject(413);
  const body = await request.json().catch(() => null);
  const format = uploadFormat(body?.type, body?.size);
  if (!format) return reject(400);
  const pathname = 'gallery/media/' + randomUUID().replaceAll('-', '') + '.' + format.extension;
  try {
    const token = await generateClientTokenFromReadWriteToken({
      pathname, allowedContentTypes: [format.type], maximumSizeInBytes: body.size,
      validUntil: Date.now() + 15 * 60 * 1000, addRandomSuffix: false, allowOverwrite: false,
    });
    return Response.json({ pathname, token }, { headers });
  } catch {
    return reject(503);
  }
}
