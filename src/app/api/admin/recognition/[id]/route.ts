import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { clientIp } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";

const patchSchema = z.object({
  isPublished: z.boolean(),
});

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Params) {
  const guard = await requireRole(["SUPER_ADMIN", "CONTENT_EDITOR"]);
  if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Provide an isPublished boolean." }, { status: 400 });
  }

  const existing = await db.recognition.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Recognition entry not found." }, { status: 404 });

  const updated = await db.recognition.update({
    where: { id },
    data: { isPublished: parsed.data.isPublished },
  });

  await audit({
    actorEmail: guard.user.email,
    actorRole: guard.user.role,
    action: "STATUS_CHANGE",
    entity: "Recognition",
    entityId: existing.shortName,
    before: { isPublished: existing.isPublished },
    after: { isPublished: updated.isPublished },
    ip: clientIp(req),
    userAgent: req.headers.get("user-agent") ?? undefined,
  });

  return NextResponse.json({ recognition: updated });
}
