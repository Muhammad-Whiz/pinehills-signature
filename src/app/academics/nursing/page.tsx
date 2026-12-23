import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DepartmentDetail } from "@/components/site/department-detail";
import { getDepartment } from "@/lib/departments";

export const metadata: Metadata = {
  title: "Department of Nursing",
  description:
    "BS Nursing (4 Years), Post RN BSN (2 Years), CNA and LHV diplomas — KMU-affiliated nursing programs at Pine Hills INAHS Abbottabad with clinical training at Ayub Medical Complex, DHQ and IDC.",
};

export default function NursingPage() {
  const dept = getDepartment("nursing");
  if (!dept) notFound();
  return <DepartmentDetail dept={dept} />;
}
