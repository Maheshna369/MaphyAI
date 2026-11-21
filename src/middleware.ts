import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const host = req.headers.get("host") || "";
  const isAdminSubdomain = host.startsWith("admin.");
  const userToken = req.cookies.get("user_token")?.value;
  const adminToken = req.cookies.get("admin_token")?.value;

  // Ignore Next.js internals
  if (
    path.startsWith("/_next") ||
    path.startsWith("/api") ||
    path.startsWith("/static") ||
    path === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // =========================
  // ADMIN SUBDOMAIN REWRITE
  // =========================

  if (isAdminSubdomain) {
    const rewriteUrl = req.nextUrl.clone();

    // Prevent double /admin/admin
    if (!path.startsWith("/admin")) {
      rewriteUrl.pathname = `/admin${path}`;

      return NextResponse.rewrite(rewriteUrl);
    }
  }

  // Protect all admin routes
  if (path.startsWith("/admin") && path !== "/admin/login" && !adminToken) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // Prevent admin from visiting root "/"
  // if admin token exists but no user token
  if (path === "/" && adminToken && !userToken) {
    return NextResponse.redirect(new URL("/admin/home", req.url));
  }
  if (path === "/admin/login" && adminToken && !userToken) {
    return NextResponse.redirect(new URL("/admin/home", req.url));
  }
  const country =
    req.headers.get("x-vercel-ip-country") ||
    (process.env.NODE_ENV === "development" ? "IN" : "US");

  const response = NextResponse.next();

  // Set currency once
  if (!req.cookies.get("currency")) {
    response.cookies.set("currency", country === "IN" ? "INR" : "USD");
  }

  return response;
}
