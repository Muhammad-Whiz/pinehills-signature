import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireRole } from "@/lib/auth";
import { clientIp } from "@/lib/rate-limit";
import { audit } from "@/lib/audit";

const campaignSchema = z.object({
  id: z.string().min(1),
  intakeName: z.enum(["Spring", "Fall"]),
  year: z.coerce.number().int().min(2024).max(2040),
  opensAt: z.string().min(4).max(40).nullable(),
  deadline: z.string().min(4).max(40).nullable(),
  classesStart: z.string().min(4).max(40).nullable(),
  status: z.enum(["UPCOMING", "OPEN", "CLOSED"]),
  announcementLine: z.string().min(4).max(240),
  ctaLabel: z.string().min(1).max(40),
  ctaHref: z.string().min(1).max(200),
  programsNote: z.string().max(200).nullable(),
  isActive: z.boolean(),
});

function parseDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export async function PATCH(req: NextRequest) {
  const guard = await requireRole(["SUPER_ADMIN", "ADMISSIONS_ADMIN"]);
  if (!guard.ok) {
    return NextResponse.json({ error: guard.error }, { status: guard.status });
  }

  const body = await req.json().catch(() => null);
  const parsed = campaignSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid campaign data.", issues: z.flattenError(parsed.error) },
      { status: 400 }
    );
  }
  const data = parsed.data;

  const existing = await db.admissionCampaign.findUnique({ where: { id: data.id } });
  if (!existing) {
    return NextResponse.json({ error: "Campaign not found." }, { status: 404 });
  }

  const updated = await db.$transaction(async (tx) => {
    // Only one active campaign at a time — switching the flag deactivates the rest
    if (data.isActive) {
      await tx.admissionCampaign.updateMany({
        where: { isActive: true, NOT: { id: data.id } },
        data: { isActive: false },
      });
    }
    return tx.admissionCampaign.update({
      where: { id: data.id },
      data: {
        intakeName: data.intakeName,
        year: data.year,
        label: `${data.intakeName} ${data.year}`,
        opensAt: parseDate(data.opensAt),
        deadline: parseDate(data.deadline),
        classesStart: parseDate(data.classesStart),
        status: data.status,
        announcementLine: data.announcementLine,
        ctaLabel: data.ctaLabel,
        ctaHref: data.ctaHref,
        programsNote: data.programsNote || null,
        isActive: data.isActive,
      },
    });
  });

  await audit({
    actorEmail: guard.user.email,
    actorRole: guard.user.role,
    action: "UPDATE",
    entity: "AdmissionCampaign",
    entityId: updated.label,
    before: {
      label: existing.label,
      status: existing.status,
      opensAt: existing.opensAt,
      deadline: existing.deadline,
      announcementLine: existing.announcementLine,
      ctaLabel: existing.ctaLabel,
      ctaHref: existing.ctaHref,
      isActive: existing.isActive,
    },
    after: {
      label: updated.label,
      status: updated.status,
      opensAt: updated.opensAt,
      deadline: updated.deadline,
      announcementLine: updated.announcementLine,
      ctaLabel: updated.ctaLabel,
      ctaHref: updated.ctaHref,
      isActive: updated.isActive,
    },
    ip: clientIp(req),
    userAgent: req.headers.get("user-agent") ?? undefined,
  });

  return NextResponse.json({ campaign: updated });
}
