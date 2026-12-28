// Only a shortcut. The review desk authenticates the owner on Sites.
export function GET() {
  return new Response(null, {
    status: 307,
    headers: {
      Location: 'https://mobile-world-review-desk.mobileworldfaridabai.chatgpt.site/',
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
      'Referrer-Policy': 'no-referrer',
    },
  })
}
