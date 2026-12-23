import { NextResponse } from "next/server";
import { db } from "@/lib/db";

/**
 * Public admissions-campaign endpoint (spec §03).
 * The website NEVER hardcodes an intake — everything is CMS-controlled.
 */
export async function GET() {
  const now = new Date();

  // Auto-derive OPEN/CLOSED/UPCOMING from dates; fall back to admin-set status
  const active = await db.admissionCampaign.findFirst({
    where: { isActive: true },
    orderBy: { updatedAt: "desc" },
  });

  if (!active) return NextResponse.json({ campaign: null });

  let status = active.status;
  if (active.opensAt && active.deadline) {
    status = now < active.opensAt ? "UPCOMING" : now > active.deadline ? "CLOSED" : "OPEN";
  } else if (active.deadline) {
    status = now > active.deadline ? "CLOSED" : active.status === "CLOSED" ? "CLOSED" : "OPEN";
  }

  const daysLeft = active.deadline ? Math.ceil((active.deadline.getTime() - now.getTime()) / 86400000) : null;

  return NextResponse.json({
    campaign: {
      id: active.id,
      label: active.label,
      intakeName: active.intakeName,
      year: active.year,
      status,
      opensAt: active.opensAt,
      deadline: active.deadline,
      classesStart: active.classesStart,
      announcementLine: active.announcementLine,
      ctaLabel: active.ctaLabel,
      ctaHref: active.ctaHref,
      programsNote: active.programsNote,
      daysLeft,
    },
  });
}
