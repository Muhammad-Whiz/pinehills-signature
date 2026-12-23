import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import { RecognitionManager } from "@/app/admin/recognition/recognition-manager";
import { EmptyState } from "@/components/admin/ui-bits";

export const metadata: Metadata = { title: "Recognition" };
export const dynamic = "force-dynamic";

export default async function RecognitionPage() {
  const user = await getAuthUser();
  const canManage = user?.role === "SUPER_ADMIN" || user?.role === "CONTENT_EDITOR";

  if (!canManage) {
    return (
      <div className="py-10">
        <EmptyState
          title="Recognition management is restricted"
          description="Only Super Admin and Content Editor accounts manage affiliations, regulatory bodies and clinical partners."
        />
      </div>
    );
  }

  const recognitions = await db.recognition.findMany({
    orderBy: [{ sortOrder: "asc" }, { shortName: "asc" }],
  });

  return <RecognitionManager recognitions={recognitions} />;
}
