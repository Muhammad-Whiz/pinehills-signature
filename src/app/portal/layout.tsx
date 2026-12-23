/**
 * /portal layout — Student Portal application shell.
 * <AppChrome /> hides the public website header/footer (body[data-chrome="app"]);
 * PortalShell renders the shadcn sidebar + topbar on every route EXCEPT the
 * sign-in screen, which it passes through bare.
 */
import { AppChrome } from "@/components/site/app-chrome";
import { PortalShell } from "@/components/portal/portal-shell";

export const metadata = {
  title: "Student Portal",
  description:
    "The Pine Hills INAHS digital campus — courses, documents, fee ledger, announcements and calendar for enrolled students.",
};

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AppChrome />
      <PortalShell>{children}</PortalShell>
    </>
  );
}
