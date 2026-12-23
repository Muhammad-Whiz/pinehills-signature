import { NextRequest, NextResponse } from "next/server";
import { getAuthUser, clearSessionCookie } from "@/lib/auth";
import { audit } from "@/lib/audit";
import { clientIp } from "@/lib/rate-limit";

export async function GET() {
  const user = await getAuthUser();
  if (!user) return NextResponse.json({ user: null }, { status: 401 });
  return NextResponse.json({
    user: { name: user.name, email: user.email, role: user.role, studentId: user.studentId, staffId: user.staffId },
  });
}

export async function DELETE(req: NextRequest) {
  const user = await getAuthUser();
  await clearSessionCookie();
  if (user) {
    await audit({ actorEmail: user.email, actorRole: user.role, action: "LOGOUT", entity: "User", entityId: user.sub, ip: clientIp(req) });
  }
  return NextResponse.json({ ok: true });
}
