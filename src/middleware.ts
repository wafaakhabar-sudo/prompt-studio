import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Protects /dashboard, /studio, and /history.
 * Replace the session check below with your auth provider's token/cookie
 * verification (e.g. NextAuth, Clerk, Lucia, custom JWT).
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // TODO: replace with real session check
  // const session = request.cookies.get("session")?.value;
  // if (!session) {
  //   return NextResponse.redirect(new URL("/sign-in", request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/studio/:path*", "/history/:path*"],
};
