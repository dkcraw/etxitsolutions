import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { LEGACY_REDIRECTS } from "@/lib/legacy-redirects"
import { securityHeaders } from "@/lib/security-headers.mjs"

// next.config headers() only reach static files on next-on-pages, so pages get
// the same security headers here.
function withSecurityHeaders(response: NextResponse) {
  for (const { key, value } of securityHeaders) response.headers.set(key, value)
  return response
}

function redirect(location: string) {
  return withSecurityHeaders(
    new NextResponse(null, {
      status: 301,
      headers: { Location: location },
    }),
  )
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const legacy = LEGACY_REDIRECTS[pathname]

  if (legacy) {
    return redirect(new URL(legacy, request.url).href)
  }

  if (pathname.length > 1 && pathname.endsWith("/")) {
    const stripped = pathname.replace(/\/+$/, "") || "/"
    return redirect(new URL(`${stripped}${search}`, request.url).href)
  }

  return withSecurityHeaders(NextResponse.next())
}

export const runtime = "experimental-edge"

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
}
