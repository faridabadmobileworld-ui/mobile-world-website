import { NextResponse, type NextRequest } from "next/server";
import { midnightIST } from "./data/newYear2027Time";

// Returning an uncached 404 here prevents a pre-release visit from putting a
// negative response in the article ISR cache. Next exposes matcher strings in
// the client manifest, so the full names must stay inside the server handler.
export const config = {
  matcher: [
    "/posts/happy-new-:slug",
    "/images/mw-dil-:asset",
    { source: "/_next/image", has: [{ type: "query", key: "url", value: ".*mw-dil-.*" }] },
  ],
};

export function proxy(request: NextRequest) {
  if (Date.now() >= Date.parse(midnightIST)) return NextResponse.next();
  const { pathname, searchParams } = request.nextUrl;
  const path = pathname === "/_next/image" ? searchParams.get("url") ?? "" : pathname;
  if (!/^\/posts\/happy-new-year-2027-mobile-world\/?$/.test(path) &&
      !/^\/images\/mw-dil-se-2027\.(?:jpg|mp4|gif)(?:[?#].*)?$/.test(path)) return NextResponse.next();
  return new NextResponse(null, {
    status: 404,
    headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
