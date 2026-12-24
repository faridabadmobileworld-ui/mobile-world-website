const formats = [
  { extension: 'jpg', type: 'image/jpeg' },
  { extension: 'png', type: 'image/png' },
  { extension: 'webp', type: 'image/webp' },
  { extension: 'mp4', type: 'video/mp4' },
  { extension: 'webm', type: 'video/webm' },
];

export function uploadFormat(type: unknown, size: unknown) {
  const format = formats.find(item => item.type === type);
  if (!format || typeof size !== 'number' || !Number.isSafeInteger(size) || size <= 0) return null;
  const maxMB = format.type.startsWith('video/') ? 100 : 10;
  return size <= maxMB * 1024 * 1024 ? format : null;
}

// Only server-produced identifiers may be resolved inside the private store.
export function mediaLocation(src: string) {
  if (typeof src !== 'string') return null;
  const match = /^\/api\/gallery\/media\/([0-9a-f]{32}\.([a-z0-9]+))$/.exec(src);
  const format = match && formats.find(item => item.extension === match[2]);
  if (!match || !format) return null;
  return { ...format, path: 'gallery/media/' + match[1] };
}

// File.type comes from the device. Confirm the container before accepting a post.
export function matchesHeader(type: string, bytes: Uint8Array) {
  const marker = (offset: number, value: string) =>
    Array.from(value).every((char, i) => bytes[offset + i] === char.charCodeAt(0));
  switch (type) {
    case 'image/jpeg': return marker(0, '\xff\xd8\xff');
    case 'image/png': return marker(0, '\x89PNG\r\n\x1a\n');
    case 'image/webp': return marker(0, 'RIFF') && marker(8, 'WEBP');
    case 'video/mp4': return marker(4, 'ftyp') && !['avif', 'avis', 'heic', 'mif1'].some(brand => marker(8, brand));
    case 'video/webm': return marker(0, '\x1a\x45\xdf\xa3');
    default: return false;
  }
}
