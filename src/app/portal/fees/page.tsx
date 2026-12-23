import { requireStudentPage } from "@/lib/portal-page";
import { FeesSection } from "@/components/portal/sections";
import { PageHeading } from "@/components/portal/page-heading";

export const metadata = {
  title: "Fees",
};

export const dynamic = "force-dynamic";

export default async function PortalFeesPage() {
  const data = await requireStudentPage();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
      <PageHeading
        eyebrow="Digital Campus · Accounts"
        title="Fees"
        description="Your complete fee ledger — every challan issued against your roll number, with due dates and settlement status."
      />
      <FeesSection fees={data.fees} outstanding={data.feeOutstanding} />
    </div>
  );
}
