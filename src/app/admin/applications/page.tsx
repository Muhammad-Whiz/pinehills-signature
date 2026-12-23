import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import { ApplicationsManager } from "@/app/admin/applications/applications-manager";

export const metadata: Metadata = { title: "Applications" };
export const dynamic = "force-dynamic";

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; ref?: string }>;
}) {
  const { status, ref } = await searchParams;
  const user = await getAuthUser();

  const applications = await db.application.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { timeline: { orderBy: { createdAt: "desc" }, take: 30 } },
  });

  const canManage = user?.role === "SUPER_ADMIN" || user?.role === "ADMISSIONS_ADMIN";

  return (
    <ApplicationsManager
      initialApplications={applications}
      canManage={canManage}
      initialStatus={status}
      initialRef={ref}
    />
  );
}
