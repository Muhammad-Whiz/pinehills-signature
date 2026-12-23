import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { clientIp } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";

const ANNOUNCEMENT_ROLES = ["SUPER_ADMIN", "ADMISSIONS_ADMIN", "ACADEMIC_ADMIN", "CONTENT_EDITOR"] as const;

const createSchema = z.object({
  title: z.string().min(3).max(160),
  body: z.string().min(3).max(4000),
  audience: z.enum(["PUBLIC", "STUDENT", "STAFF", "ALL"]).default("ALL"),
  category: z.enum(["General", "Academic", "Admissions", "Finance", "Event"]).default("General"),
  isPinned: z.boolean().default(false),
  isPublished: z.boolean().default(true),
});

export async function GET() {
  const guard = await requireRole(ADMIN_ROLES);
  if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });

  const announcements = await db.announcement.findMany({
    orderBy: [{ isPinned: "desc" }, { publishedAt: "desc" }],
    take: 200,
  });
  return NextResponse.json({ announcements });
}

export async function POST(req: NextRequest) {
  const guard = await requireRole([...ANNOUNCEMENT_ROLES]);
  if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid announcement.", issues: z.flattenError(parsed.error) },
      { status: 400 }
    );
  }

  const created = await db.announcement.create({ data: parsed.data });

  await audit({
    actorEmail: guard.user.email,
    actorRole: guard.user.role,
    action: "CREATE",
    entity: "Announcement",
    entityId: created.id,
    after: { title: created.title, audience: created.audience, category: created.category, isPublished: created.isPublished, isPinned: created.isPinned },
    ip: clientIp(req),
    userAgent: req.headers.get("user-agent") ?? undefined,
  });

  return NextResponse.json({ announcement: created }, { status: 201 });
}
