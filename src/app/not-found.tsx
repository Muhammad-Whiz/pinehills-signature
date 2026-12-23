import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-pine text-white grain dark:bg-pine-deep">
      <div className="container-editorial relative py-24 text-center">
        <p className="font-mono-label text-[11px] text-gold">404 — Page not found</p>
        <h1 className="display-hero mx-auto mt-5 max-w-2xl text-[clamp(36px,6vw,72px)]">
          This corridor leads nowhere.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15.5px] text-white/65">
          The page you're looking for has moved or never existed. Let's get you back to campus.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 text-[15px] font-semibold text-ink transition-transform duration-300 hover:scale-[1.04]"
          >
            <ArrowLeft className="h-4.5 w-4.5 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to home
          </Link>
          <Link
            href="/academics"
            className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-7 text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
          >
            Explore programs
          </Link>
        </div>
      </div>
    </section>
  );
}
