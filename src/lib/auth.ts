/**
 * Pine Hills INAHS — Authentication & Authorization
 *
 * Security model (spec §23/§24/§25):
 *  - bcrypt password hashing (cost 12)
 *  - stateless JWT sessions (jose, HS256) in HttpOnly + Secure + SameSite=Lax cookies
 *  - tokenVersion on User → instant global session revocation
 *  - role-based access control on EVERY API route (never trust the client)
 *  - short-lived admin sessions (8h) vs student sessions (7d)
 */
import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

export const SESSION_COOKIE = "ph_session";

export type Role =
  | "SUPER_ADMIN"
  | "ADMISSIONS_ADMIN"
  | "ACADEMIC_ADMIN"
  | "FINANCE_ADMIN"
  | "FACULTY"
  | "STUDENT"
  | "CONTENT_EDITOR";

export const ADMIN_ROLES: Role[] = [
  "SUPER_ADMIN",
  "ADMISSIONS_ADMIN",
  "ACADEMIC_ADMIN",
  "FINANCE_ADMIN",
  "FACULTY",
  "CONTENT_EDITOR",
];

export type SessionPayload = {
  sub: string; // user id
  email: string;
  name: string;
  role: Role;
  tokenVersion: number;
};

function getSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) {
    // Dev fallback — production MUST set AUTH_SECRET env var (see DEPLOY.md)
    return new TextEncoder().encode("pine-hills-dev-secret-do-not-use-in-production-min-32-chars!!");
  }
  return new TextEncoder().encode(secret);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  const isAdmin = ADMIN_ROLES.includes(payload.role);
  const maxAge = isAdmin ? 8 * 60 * 60 : 7 * 24 * 60 * 60; // admins: 8h, students: 7d
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer("pinehills.edu.pk")
    .setExpirationTime(`${maxAge}s`)
    .sign(getSecret());
}

export async function setSessionCookie(token: string) {
  const payload = await verifySessionToken(token);
  const maxAge = payload && ADMIN_ROLES.includes(payload.role) ? 8 * 60 * 60 : 7 * 24 * 60 * 60;
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret(), { issuer: "pinehills.edu.pk" });
    return {
      sub: payload.sub as string,
      email: payload.email as string,
      name: payload.name as string,
      role: payload.role as Role,
      tokenVersion: payload.tokenVersion as number,
    };
  } catch {
    return null;
  }
}

/** Returns the authenticated user from the session cookie, re-validating against DB (active + tokenVersion). */
export async function getAuthUser(): Promise<(SessionPayload & { studentId?: string; staffId?: string }) | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const payload = await verifySessionToken(token);
  if (!payload) return null;

  const user = await db.user.findUnique({
    where: { id: payload.sub },
    include: { student: { select: { id: true } }, staff: { select: { id: true } } },
  });
  if (!user || !user.isActive || user.tokenVersion !== payload.tokenVersion) return null;

  return {
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role as Role,
    tokenVersion: user.tokenVersion,
    studentId: user.student?.id,
    staffId: user.staff?.id,
  };
}

/** API guard — 401/403 JSON responses. Always server-side. */
export async function requireRole(roles: Role[]): Promise<
  { ok: true; user: NonNullable<Awaited<ReturnType<typeof getAuthUser>>> } | { ok: false; status: 401 | 403; error: string }
> {
  const user = await getAuthUser();
  if (!user) return { ok: false, status: 401, error: "Authentication required." };
  if (!roles.includes(user.role)) return { ok: false, status: 403, error: "You do not have permission to perform this action." };
  return { ok: true, user };
}
