import { requireStudentPage } from "@/lib/portal-page";
import { DocumentsSection } from "@/components/portal/sections";
import { PageHeading } from "@/components/portal/page-heading";

export const metadata = {
  title: "Documents",
};

export const dynamic = "force-dynamic";

export default async function PortalDocumentsPage() {
  const data = await requireStudentPage();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-7">
      <PageHeading
        eyebrow="Digital Campus · Records"
        title="Documents"
        description="Admission letters, certificates and result cards issued to you by the institute — download when available, collect certified copies in person."
      />
      <DocumentsSection documents={data.documents} />
    </div>
  );
}
