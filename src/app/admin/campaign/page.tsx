import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import { CampaignEditor } from "@/app/admin/campaign/campaign-editor";
import { AdminDate, CampaignStatusChip } from "@/components/admin/ui-bits";

export const metadata: Metadata = { title: "Admissions Campaign" };
export const dynamic = "force-dynamic";

export default async function CampaignPage() {
  const user = await getAuthUser();

  const [active, history] = await Promise.all([
    db.admissionCampaign.findFirst({ where: { isActive: true } }),
    db.admissionCampaign.findMany({
      where: { isActive: false },
      orderBy: { updatedAt: "desc" },
      take: 6,
    }),
  ]);

  const canManage = user?.role === "SUPER_ADMIN" || user?.role === "ADMISSIONS_ADMIN";

  return (
    <div className="space-y-6">
      <CampaignEditor campaign={active} canManage={canManage} />

      {history.length > 0 ? (
        <section aria-label="Past campaigns">
          <p className="font-mono-label text-muted-foreground">Past campaigns</p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {history.map((c) => (
              <li key={c.id} className="rounded-2xl border bg-card p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-semibold">{c.label}</p>
                  <CampaignStatusChip status={c.status} />
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {c.announcementLine}
                </p>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  Deadline <AdminDate date={c.deadline} /> · updated <AdminDate date={c.updatedAt} />
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
