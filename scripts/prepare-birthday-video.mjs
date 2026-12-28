// Keep each source piece below the publication transport's per-file limit.
// Serve a single fast-start MP4 with the original audio and video streams.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const bytes = Buffer.concat([0, 1].map(i => readFileSync(new URL(
  '../assets/vivo-birthday/birthday-' + i, import.meta.url
))));
const digest = createHash('sha256').update(bytes).digest('hex');
if (digest !== '25dc1f269eaf8ffb8190f161e5bd430bb310df121759299eea839eaad9a4fcf9') {
  throw Error('Incomplete birthday recording');
}
const dir = new URL('../public/videos/', import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL('vivo-tarun-birthday-2026.mp4', dir), bytes);
