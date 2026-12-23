import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import { AnnouncementsManager } from "@/app/admin/announcements/announcements-manager";

export const metadata: Metadata = { title: "Announcements" };
export const dynamic = "force-dynamic";

export default async function AnnouncementsPage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string }>;
}) {
  const { new: openNew } = await searchParams;
  const user = await getAuthUser();

  const announcements = await db.announcement.findMany({
    orderBy: [{ isPinned: "desc" }, { publishedAt: "desc" }],
    take: 200,
  });

  const canManage =
    user?.role === "SUPER_ADMIN" ||
    user?.role === "ADMISSIONS_ADMIN" ||
    user?.role === "ACADEMIC_ADMIN" ||
    user?.role === "CONTENT_EDITOR";

  return (
    <AnnouncementsManager
      initialAnnouncements={announcements}
      canManage={canManage}
      openNewOnMount={openNew === "1"}
    />
  );
}
