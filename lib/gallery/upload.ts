'use client';

import { put } from '@vercel/blob/client';
import { matchesHeader, uploadFormat } from './media-rules';

export async function uploadMedia(file: File, onProgress: (percent: number) => void, signal?: AbortSignal): Promise<string> {
  const { type, size } = file;
  if (!uploadFormat(type, size)) {
    throw new Error('JPG, PNG या WebP photo 10 MB तक और MP4 या WebM video 100 MB तक चुनिए।');
  }
  if (!matchesHeader(type, new Uint8Array(await file.slice(0, 32).arrayBuffer()))) {
    throw new Error('File का format सही नहीं है। दूसरी photo या video चुनिए।');
  }
  onProgress(0);
  const auth = await fetch('/api/gallery/upload', {
    method: 'POST', signal,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type, size }),
  });
  if (auth.status === 401 || auth.status === 403) throw new Error('कृपया owner login फिर से कीजिए।');
  if (!auth.ok) throw new Error('Upload अभी उपलब्ध नहीं है। थोड़ी देर में फिर कोशिश कीजिए।');
  const { pathname, token } = await auth.json();
  try {
    await put(pathname, file, {
      access: 'private', token, contentType: type, abortSignal: signal,
      // Direct browser upload. Blob SDK 2.8.1 uses 8 MiB parts. For one part,
      // a single PUT avoids both multipart initiation and completion.
      multipart: size > 8 * 1024 * 1024,
      onUploadProgress: ({ percentage }) => onProgress(Math.round(percentage)),
    });
  } catch {
    throw new Error('File upload नहीं हुई। अपना connection जाँचकर फिर कोशिश कीजिए।');
  }
  onProgress(100);
  return '/api/' + pathname;
}

// Extract a frame locally. Unsupported codecs and slow devices should never
// prevent the original video from being added to the post.
export async function uploadVideoPoster(file: File): Promise<string | undefined> {
  if (!file.type.startsWith('video/') || !uploadFormat(file.type, file.size)) return;
  const video = document.createElement('video');
  const url = URL.createObjectURL(file);
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12_000);
  try {
    const poster = await new Promise<Blob | null>(resolve => {
      controller.signal.addEventListener('abort', () => resolve(null), { once: true });
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
      video.onerror = () => resolve(null);
      video.onloadedmetadata = () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          video.currentTime = Math.min(0.6, video.duration / 2);
        }
      };
      const capture = () => {
        if (video.seeking || video.readyState < 2) return;
        video.onseeked = video.onloadeddata = null;
        try {
          const canvas = document.createElement('canvas');
          const scale = Math.min(1, 1200 / Math.max(video.videoWidth, video.videoHeight));
          canvas.width = Math.round(video.videoWidth * scale);
          canvas.height = Math.round(video.videoHeight * scale);
          const context = canvas.getContext('2d');
          if (!context) return resolve(null);
          context.drawImage(video, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(resolve, 'image/jpeg', 0.85);
        } catch {
          resolve(null);
        }
      };
      video.onloadeddata = video.onseeked = capture;
      video.src = url;
    });
    if (!poster || controller.signal.aborted) return;
    const cover = new File([poster], 'cover.jpg', { type: 'image/jpeg' });
    return await uploadMedia(cover, () => {}, controller.signal);
  } catch {
    return undefined;
  } finally {
    window.clearTimeout(timeout);
    video.onerror = video.onloadedmetadata = video.onloadeddata = video.onseeked = null;
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(url);
  }
}
