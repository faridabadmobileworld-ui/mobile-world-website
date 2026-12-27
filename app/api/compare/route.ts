import { loadComparison } from '@/lib/compare/server';

const headers = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' };

export async function GET(request: Request) {
  const url = new URL(request.url);
  if (url.search.length > 4096) return new Response(null, { status: 414, headers });
  const params: Record<string, string | string[]> = {};
  for (const [key, value] of url.searchParams) {
    if (!/^(?:[mvc][123]|different)$/.test(key)) continue;
    // A repeated parameter is ambiguous. Pass an array to the shared validator
    // so it can reject this slot without losing other valid choices.
    params[key] = key in params ? [] : value;
  }
  const data = await loadComparison(params);
  const compact = url.searchParams.get('columns') === '1';
  return Response.json(compact ? { ...data, items: [] } : data, { headers });
}
