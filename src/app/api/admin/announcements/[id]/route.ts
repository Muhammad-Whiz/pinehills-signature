import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { clientIp } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";

const ANNOUNCEMENT_ROLES = ["SUPER_ADMIN", "ADMISSIONS_ADMIN", "ACADEMIC_ADMIN", "CONTENT_EDITOR"] as const;

const patchSchema = z.object({
  title: z.string().min(3).max(160).optional(),
  body: z.string().min(3).max(4000).optional(),
  audience: z.enum(["PUBLIC", "STUDENT", "STAFF", "ALL"]).optional(),
  category: z.enum(["General", "Academic", "Admissions", "Finance", "Event"]).optional(),
  isPinned: z.boolean().optional(),
  isPublished: z.boolean().optional(),
});

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Params) {
  const guard = await requireRole([...ANNOUNCEMENT_ROLES]);
  if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update.", issues: z.flattenError(parsed.error) },
      { status: 400 }
    );
  }

  const existing = await db.announcement.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Announcement not found." }, { status: 404 });

  const updated = await db.announcement.update({ where: { id }, data: parsed.data });

  const isPublishToggle =
    parsed.data.isPublished !== undefined && parsed.data.isPublished !== existing.isPublished;

  await audit({
    actorEmail: guard.user.email,
    actorRole: guard.user.role,
    action: isPublishToggle ? "STATUS_CHANGE" : "UPDATE",
    entity: "Announcement",
    entityId: updated.id,
    before: {
      title: existing.title,
      audience: existing.audience,
      category: existing.category,
      isPinned: existing.isPinned,
      isPublished: existing.isPublished,
    },
    after: {
      title: updated.title,
      audience: updated.audience,
      category: updated.category,
      isPinned: updated.isPinned,
      isPublished: updated.isPublished,
    },
    ip: clientIp(req),
    userAgent: req.headers.get("user-agent") ?? undefined,
  });

  return NextResponse.json({ announcement: updated });
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const guard = await requireRole([...ANNOUNCEMENT_ROLES]);
  if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });

  const { id } = await params;
  const existing = await db.announcement.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Announcement not found." }, { status: 404 });

  await db.announcement.delete({ where: { id } });

  await audit({
    actorEmail: guard.user.email,
    actorRole: guard.user.role,
    action: "DELETE",
    entity: "Announcement",
    entityId: existing.id,
    before: { title: existing.title, audience: existing.audience, category: existing.category },
    ip: clientIp(req),
    userAgent: req.headers.get("user-agent") ?? undefined,
  });

  return NextResponse.json({ ok: true });
}
