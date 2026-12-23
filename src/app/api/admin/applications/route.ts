import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole, ADMIN_ROLES } from "@/lib/auth";
import { clientIp } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";

const querySchema = z.object({
  status: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  offset: z.coerce.number().int().min(0).optional(),
});

export async function GET(req: NextRequest) {
  const guard = await requireRole(ADMIN_ROLES);
  if (!guard.ok) {
    return NextResponse.json({ error: guard.error }, { status: guard.status });
  }

  const url = new URL(req.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid query parameters." }, { status: 400 });
  }

  const limit = parsed.data.limit ?? 100;
  const offset = parsed.data.offset ?? 0;

  const where = parsed.data.status ? { status: parsed.data.status } : {};

  const [applications, groups, total] = await Promise.all([
    db.application.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: limit,
      skip: offset,
      include: {
        timeline: { orderBy: { createdAt: "desc" }, take: 30 },
      },
    }),
    db.application.groupBy({ by: ["status"], _count: { _all: true } }),
    db.application.count(),
  ]);

  const counts: Record<string, number> = {};
  for (const g of groups) counts[g.status] = g._count._all;

  return NextResponse.json({
    applications,
    counts,
    total,
    limit,
    offset,
  });
}

export async function POST(req: NextRequest) {
  // Manual application intake (front-desk / phone intake) — audited creation.
  const guard = await requireRole(["SUPER_ADMIN", "ADMISSIONS_ADMIN"]);
  if (!guard.ok) {
    return NextResponse.json({ error: guard.error }, { status: guard.status });
  }

  const body = await req.json().catch(() => null);
  const schema = z.object({
    fullName: z.string().min(3).max(120),
    email: z.string().email().max(200),
    phone: z.string().min(10).max(30),
    cnic: z.string().min(10).max(15),
    gender: z.enum(["male", "female"]),
    program: z.string().min(2).max(120),
    lastQualification: z.string().min(2).max(120),
    obtainedMarks: z.string().min(1).max(10),
    totalMarks: z.string().min(1).max(10),
    city: z.string().min(2).max(80),
    message: z.string().max(2000).optional(),
  });
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid application data.", issues: z.flattenError(parsed.error) }, { status: 400 });
  }

  const year = new Date().getFullYear();
  let referenceId = `PH-${year}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  for (let i = 0; i < 5; i++) {
    const exists = await db.application.findUnique({ where: { referenceId } });
    if (!exists) break;
    referenceId = `PH-${year}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
  }

  const created = await db.application.create({
    data: {
      ...parsed.data,
      referenceId,
      timeline: { create: { status: "new", note: "Application recorded from the CMS console", actor: guard.user.name } },
    },
    include: { timeline: { orderBy: { createdAt: "desc" } } },
  });

  await audit({
    actorEmail: guard.user.email,
    actorRole: guard.user.role,
    action: "CREATE",
    entity: "Application",
    entityId: created.id,
    after: { referenceId: created.referenceId, fullName: created.fullName },
    ip: clientIp(req),
    userAgent: req.headers.get("user-agent") ?? undefined,
  });

  return NextResponse.json({ application: created }, { status: 201 });
}
