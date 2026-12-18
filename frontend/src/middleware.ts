import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const publicPages = new Set([
    "/",
    "/about",
    "/blog",
    "/changelog",
    "/contact",
    "/domain-for-sale",
    "/faq",
    "/features",
    "/integrations",
    "/pricing",
    "/privacy",
    "/terms",
    "/robots.txt",
    "/sitemap.xml",
  ]);

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/icon") ||
    pathname.startsWith("/apple-icon") ||
    publicPages.has(pathname) ||
    pathname.startsWith("/blog/")
  ) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!.*\\.(?:ico|png|svg|jpg|jpeg|gif|webp|webmanifest)$).*)"],
};
