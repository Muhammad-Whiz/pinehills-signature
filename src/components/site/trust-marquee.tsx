import Image from "next/image";

const ITEMS = [
  "KMU Affiliated",
  "Est. 2021",
  "Ayub Medical Complex",
  "DHQ Teaching Hospital",
  "PHC Recognized",
  "Nursing Council Registered",
  "IDC Clinical Partner",
  "Skill Labs & e-Library",
];

/** Trust marquee — quiet, monochrome, wide spacing (Cohere style) */
export function TrustMarquee({ dark = false }: { dark?: boolean }) {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-border bg-background py-7" aria-label="Accreditations and partners">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="animate-marquee flex w-max items-center gap-14">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-14 whitespace-nowrap">
            <span className="flex items-center gap-3">
              <Image src="/real-assets/logo.png" alt="" width={22} height={22} className="rounded-md opacity-80" />
              <span className={`font-mono-label text-[11px] ${dark ? "text-white/60" : "text-muted-foreground"}`}>{item}</span>
            </span>
            <span className="h-1 w-1 rounded-full bg-gold" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}
