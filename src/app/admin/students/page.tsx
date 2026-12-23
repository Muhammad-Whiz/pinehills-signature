import type { Metadata } from "next";
import { db } from "@/lib/db";
import { StudentsTable } from "@/app/admin/students/students-table";

export const metadata: Metadata = { title: "Students" };
export const dynamic = "force-dynamic";

export default async function StudentsPage() {
  const students = await db.student.findMany({
    orderBy: [{ status: "asc" }, { rollNo: "asc" }],
    include: {
      user: { select: { name: true, email: true, isActive: true } },
      feeRecords: { orderBy: { createdAt: "asc" } },
      documents: { orderBy: { issuedAt: "desc" } },
    },
    take: 200,
  });

  return <StudentsTable students={students} />;
}
