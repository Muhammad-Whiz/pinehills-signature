import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const careerSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(200),
  phone: z.string().min(7).max(30),
  subject: z.string().min(2).max(80),
  cnic: z.string().max(20).optional(),
  address: z.string().max(200).optional(),
  experience: z.string().max(4000).optional(),
  cvFileName: z.string().max(200).optional(),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = careerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input", issues: parsed.error.flatten() }, { status: 400 });
    }
    const saved = await db.careerApplication.create({ data: parsed.data });
    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch (error) {
    console.error("[careers] failed:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
