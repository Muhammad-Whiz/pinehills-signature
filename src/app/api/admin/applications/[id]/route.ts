import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { clientIp } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";

const PIPELINE_STATUSES = [
  "new",
  "under_review",
  "missing_docs",
  "eligible",
  "interview",
  "accepted",
  "waitlisted",
  "rejected",
  "enrolled",
] as const;

const patchSchema = z
  .object({
    status: z.enum(PIPELINE_STATUSES).optional(),
    adminNotes: z.string().max(3000).nullable().optional(),
  })
  .refine((d) => d.status !== undefined || d.adminNotes !== undefined, {
    message: "Nothing to update — provide a status or admin notes.",
  });

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  const guard = await requireRole([
    "SUPER_ADMIN",
    "ADMISSIONS_ADMIN",
    "ACADEMIC_ADMIN",
    "FINANCE_ADMIN",
    "FACULTY",
    "CONTENT_EDITOR",
  ]);
  if (!guard.ok) return NextResponse.json({ error: guard.error }, { status: guard.status });

  const { id } = await params;
  const application = await db.application.findUnique({
    where: { id },
    include: { timeline: { orderBy: { createdAt: "desc" } } },
  });
  if (!application) return NextResponse.json({ error: "Application not found." }, { status: 404 });

  return NextResponse.json({ application });
}

export async function PATCH(req: NextRequest, { params }: Params) {
  // Pipeline mutations are restricted to Super Admin + Admissions (spec §19)
  const guard = await requireRole(["SUPER_ADMIN", "ADMISSIONS_ADMIN"]);
  if (!guard.ok) {
    return NextResponse.json({ error: guard.error }, { status: guard.status });
  }

  const { id } = await params;
  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update.", issues: z.flattenError(parsed.error) },
      { status: 400 }
    );
  }

  const existing = await db.application.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Application not found." }, { status: 404 });

  const { status, adminNotes } = parsed.data;
  const statusChanged = status !== undefined && status !== existing.status;
  const notesChanged = adminNotes !== undefined && adminNotes !== existing.adminNotes;

  if (!statusChanged && !notesChanged) {
    const unchanged = await db.application.findUnique({
      where: { id },
      include: { timeline: { orderBy: { createdAt: "desc" } } },
    });
    return NextResponse.json({ application: unchanged, unchanged: true });
  }

  const ip = clientIp(req);
  const userAgent = req.headers.get("user-agent") ?? undefined;

  await db.$transaction(async (tx) => {
    const app = await tx.application.update({
      where: { id },
      data: {
        ...(statusChanged ? { status: status! } : {}),
        ...(notesChanged ? { adminNotes: adminNotes ?? null } : {}),
      },
    });

    if (statusChanged) {
      await tx.applicationEvent.create({
        data: {
          applicationId: id,
          status: status!,
          actor: guard.user.name,
        },
      });
    }

    return app;
  });

  // Audit trail — one entry per kind of change
  if (statusChanged) {
    await audit({
      actorEmail: guard.user.email,
      actorRole: guard.user.role,
      action: "STATUS_CHANGE",
      entity: "Application",
      entityId: existing.referenceId,
      before: { status: existing.status },
      after: { status: status! },
      ip,
      userAgent,
    });
  }
  if (notesChanged) {
    await audit({
      actorEmail: guard.user.email,
      actorRole: guard.user.role,
      action: "UPDATE",
      entity: "Application.adminNotes",
      entityId: existing.referenceId,
      before: { adminNotes: existing.adminNotes ?? "" },
      after: { adminNotes: adminNotes ?? "" },
      ip,
      userAgent,
    });
  }

  const full = await db.application.findUnique({
    where: { id },
    include: { timeline: { orderBy: { createdAt: "desc" } } },
  });

  return NextResponse.json({ application: full });
}
