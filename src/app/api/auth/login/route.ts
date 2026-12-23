import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { verifyPassword, createSessionToken, setSessionCookie, ADMIN_ROLES, clearSessionCookie } from "@/lib/auth";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";

const schema = z.object({
  email: z.string().email().max(160),
  password: z.string().min(8).max(128),
});

export async function POST(req: NextRequest) {
  const ip = clientIp(req);
  // Brute-force protection: 8 attempts / 10 min / IP, then 15 min block (spec §23)
  const rl = rateLimit(`login:${ip}`, { limit: 8, windowSec: 600, blockSec: 900 });
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many login attempts. Try again in ${Math.ceil(rl.retryAfterSec / 60)} minute(s).` },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email address and password." }, { status: 400 });
  }
  const { email, password } = parsed.data;

  const user = await db.user.findUnique({ where: { email: email.toLowerCase().trim() } });

  if (!user || !user.isActive) {
    await audit({ actorEmail: email, actorRole: "ANONYMOUS", action: "LOGIN_FAILED", entity: "User", ip, userAgent: req.headers.get("user-agent") ?? undefined });
    // Uniform error — never reveal whether the account exists
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) {
    await audit({ actorEmail: user.email, actorRole: user.role, action: "LOGIN_FAILED", entity: "User", entityId: user.id, ip, userAgent: req.headers.get("user-agent") ?? undefined });
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const token = await createSessionToken({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role as never,
    tokenVersion: user.tokenVersion,
  });
  await setSessionCookie(token);
  await db.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  await audit({ actorEmail: user.email, actorRole: user.role, action: "LOGIN", entity: "User", entityId: user.id, ip, userAgent: req.headers.get("user-agent") ?? undefined });

  return NextResponse.json({
    user: { name: user.name, email: user.email, role: user.role },
    redirectTo: ADMIN_ROLES.includes(user.role as never) ? "/admin" : "/portal/dashboard",
  });
}

export async function DELETE() {
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
