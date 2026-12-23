/**
 * Pine Hills INAHS — Student Portal shared data layer.
 *
 * One authoritative loader (`getStudentDashboard`) used by the
 * /api/portal/me route AND every portal server page, so the dashboard
 * tabs and the dedicated sub-pages always agree on the same numbers.
 *
 * Dates are serialised to ISO strings so the result can cross the
 * server → client component boundary safely.
 */
import { db } from "@/lib/db";

export type PortalStudent = {
  id: string;
  name: string;
  email: string;
  rollNo: string;
  programSlug: string;
  programName: string;
  semester: number;
  section: string;
  status: string;
  phone: string | null;
  cnic: string | null;
  guardianName: string | null;
  admissionDate: string;
};

export type PortalEnrollment = {
  id: string;
  progress: number;
  status: string;
  course: {
    code: string;
    title: string;
    semester: number;
    creditHours: number;
    instructorName: string | null;
  };
};

export type PortalFee = {
  id: string;
  challanNo: string;
  title: string;
  semester: number | null;
  amountDue: number;
  amountPaid: number;
  status: string; // PENDING | PAID | PARTIAL | OVERDUE
  dueDate: string | null;
  paidAt: string | null;
};

export type PortalDocument = {
  id: string;
  title: string;
  category: string;
  note: string | null;
  isDownloadable: boolean;
  fileUrl: string | null;
  issuedAt: string;
};

export type PortalAnnouncement = {
  id: string;
  title: string;
  body: string;
  category: string;
  isPinned: boolean;
  publishedAt: string;
};

export type StudentDashboardData = {
  student: PortalStudent;
  enrollments: PortalEnrollment[];
  fees: PortalFee[];
  documents: PortalDocument[];
  announcements: PortalAnnouncement[];
  /** Sum of (amountDue − amountPaid) across non-PAID records, in PKR. */
  feeOutstanding: number;
  feeTotalDue: number;
  feeTotalPaid: number;
  /** Real attendance data is not in the database yet — always null. UI must show the honest empty state. */
  attendance: null;
};

/** Programme length in semesters lives in @/lib/portal-format (client-safe). */

export async function getStudentDashboard(studentId: string): Promise<StudentDashboardData | null> {
  const student = await db.student.findUnique({
    where: { id: studentId },
    include: { user: { select: { name: true, email: true } } },
  });
  if (!student) return null;

  const [enrollments, fees, documents, announcements] = await Promise.all([
    db.enrollment.findMany({
      where: { studentId },
      orderBy: { createdAt: "asc" },
      include: {
        course: {
          select: {
            code: true,
            title: true,
            semester: true,
            creditHours: true,
            instructorName: true,
          },
        },
      },
    }),
    db.feeRecord.findMany({
      where: { studentId },
      orderBy: { dueDate: "asc" },
    }),
    db.studentDocument.findMany({
      where: { studentId },
      orderBy: { issuedAt: "desc" },
    }),
    db.announcement.findMany({
      where: { audience: { in: ["STUDENT", "ALL"] }, isPublished: true },
      orderBy: [{ isPinned: "desc" }, { publishedAt: "desc" }],
      take: 8,
    }),
  ]);

  const feeOutstanding = fees
    .filter((f) => f.status !== "PAID")
    .reduce((sum, f) => sum + Math.max(0, f.amountDue - f.amountPaid), 0);
  const feeTotalDue = fees.reduce((sum, f) => sum + f.amountDue, 0);
  const feeTotalPaid = fees.reduce((sum, f) => sum + f.amountPaid, 0);

  return {
    student: {
      id: student.id,
      name: student.user.name,
      email: student.user.email,
      rollNo: student.rollNo,
      programSlug: student.programSlug,
      programName: student.programName,
      semester: student.semester,
      section: student.section,
      status: student.status,
      phone: student.phone,
      cnic: student.cnic,
      guardianName: student.guardianName,
      admissionDate: student.admissionDate.toISOString(),
    },
    enrollments: enrollments.map((e) => ({
      id: e.id,
      progress: e.progress,
      status: e.status,
      course: {
        code: e.course.code,
        title: e.course.title,
        semester: e.course.semester,
        creditHours: e.course.creditHours,
        instructorName: e.course.instructorName,
      },
    })),
    fees: fees.map((f) => ({
      id: f.id,
      challanNo: f.challanNo,
      title: f.title,
      semester: f.semester,
      amountDue: f.amountDue,
      amountPaid: f.amountPaid,
      status: f.status,
      dueDate: f.dueDate ? f.dueDate.toISOString() : null,
      paidAt: f.paidAt ? f.paidAt.toISOString() : null,
    })),
    documents: documents.map((d) => ({
      id: d.id,
      title: d.title,
      category: d.category,
      note: d.note,
      isDownloadable: d.isDownloadable,
      fileUrl: d.fileUrl,
      issuedAt: d.issuedAt.toISOString(),
    })),
    announcements: announcements.map((a) => ({
      id: a.id,
      title: a.title,
      body: a.body,
      category: a.category,
      isPinned: a.isPinned,
      publishedAt: a.publishedAt.toISOString(),
    })),
    feeOutstanding,
    feeTotalDue,
    feeTotalPaid,
    attendance: null,
  };
}
