import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const applySchema = z.object({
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

function makeReferenceId() {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `PH-${year}-${rand}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = applySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input", issues: parsed.error.flatten() }, { status: 400 });
    }

    let referenceId = makeReferenceId();
    // Ensure uniqueness
    for (let i = 0; i < 5; i++) {
      const exists = await db.application.findUnique({ where: { referenceId } });
      if (!exists) break;
      referenceId = makeReferenceId();
    }

    const saved = await db.application.create({
      data: { ...parsed.data, referenceId },
    });

    return NextResponse.json({ ok: true, referenceId: saved.referenceId }, { status: 201 });
  } catch (error) {
    console.error("[apply] failed:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
