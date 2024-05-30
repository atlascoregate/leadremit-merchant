import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function middleware(req: NextRequest) {
  const isAuthenticated = req.cookies.get("accessToken");
  const { pathname } = req.nextUrl;
  if (pathname === "/") return null;
  if (!isAuthenticated) {
    return NextResponse.redirect(new URL("/", req.url));
  }
}
export const config = {
  matcher: ['/dashboard/:path*'],
};
