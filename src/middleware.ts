import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE = "ph_session";

function getSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    return new TextEncoder().encode("pine-hills-dev-secret-do-not-use-in-production-min-32-chars!!");
  }
  return new TextEncoder().encode(secret);
}

const ADMIN_ROLES = ["SUPER_ADMIN", "ADMISSIONS_ADMIN", "ACADEMIC_ADMIN", "FINANCE_ADMIN", "FACULTY", "CONTENT_EDITOR"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  /* ---------- Edge route guards (defense-in-depth; APIs re-check server-side) ---------- */
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const token = req.cookies.get(SESSION_COOKIE)?.value;
    let role: string | null = null;
    if (token) {
      try {
        const { payload } = await jwtVerify(token, getSecret(), { issuer: "pinehills.edu.pk" });
        role = payload.role as string;
      } catch {
        role = null;
      }
    }
    if (!role || !ADMIN_ROLES.includes(role)) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = `?next=${encodeURIComponent(pathname)}`;
      return NextResponse.redirect(url);
    }
  }

  if (pathname.startsWith("/portal") && pathname !== "/portal" && pathname !== "/portal/login") {
    const token = req.cookies.get(SESSION_COOKIE)?.value;
    let role: string | null = null;
    if (token) {
      try {
        const { payload } = await jwtVerify(token, getSecret(), { issuer: "pinehills.edu.pk" });
        role = payload.role as string;
      } catch {
        role = null;
      }
    }
    if (!role) {
      const url = req.nextUrl.clone();
      url.pathname = "/portal";
      return NextResponse.redirect(url);
    }
  }

  const res = NextResponse.next();

  /* ---------- Security headers (spec §28) ---------- */
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("X-Frame-Options", "SAMEORIGIN");
  res.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  res.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  res.headers.set("X-DNS-Prefetch-Control", "on");
  if (process.env.NODE_ENV === "production") {
    res.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|real-assets|videos).*)"],
};
