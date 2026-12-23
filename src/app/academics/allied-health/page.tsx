import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DepartmentDetail } from "@/components/site/department-detail";
import { getDepartment } from "@/lib/departments";

export const metadata: Metadata = {
  title: "Department of Allied Health Sciences",
  description:
    "BS Radiology, BS Anesthesia, BS Surgical Technology and B-Pharmacy — KMU-affiliated allied health degrees at Pine Hills INAHS Abbottabad with hospital-based training.",
};

export default function AlliedHealthPage() {
  const dept = getDepartment("allied-health");
  if (!dept) notFound();
  return <DepartmentDetail dept={dept} />;
}
