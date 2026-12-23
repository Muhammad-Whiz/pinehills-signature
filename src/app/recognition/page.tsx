import type { Metadata } from "next";
import { ArrowUpRight, Building2, CalendarCheck, Landmark, ShieldCheck, Stethoscope, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { PageHero } from "@/components/site/page-hero";
import { SectionHead } from "@/components/site/section-head";
import { CLINICAL_PARTNERS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Recognition & Affiliations",
  description:
    "Pine Hills INAHS official recognition: affiliated with Khyber Medical University (KMU); recognized under PN&MC, HERA KP, AHPC and HEC frameworks; clinical training at Ayub Medical Complex, DHQ Abbottabad and IDC.",
  alternates: { canonical: "/recognition" },
};

export const dynamic = "force-dynamic";

type RecognitionRow = {
  id: string;
  shortName: string;
  name: string;
  category: string;
  relationshipType: string;
  description: string;
  detail: string | null;
  websiteUrl: string | null;
  logoUrl: string | null;
  verifiedAt: Date | null;
};

const CATEGORY_META: Record<string, { label: string; icon: React.ElementType; blurb: string }> = {
  DEGREE_AFFILIATION: {
    label: "Degree-Affiliating University",
    icon: Landmark,
    blurb: "The university that conducts examinations and awards the degrees our graduates carry.",
  },
  REGULATORY: {
    label: "Regulatory & Professional Recognition",
    icon: ShieldCheck,
    blurb: "The councils and authorities whose frameworks govern our programmes and graduate registration.",
  },
  CLINICAL: {
    label: "Clinical Education",
    icon: Stethoscope,
    blurb: "Hospitals where knowledge becomes practice — supervised rotations in live healthcare settings.",
  },
  COMMUNITY: {
    label: "Welfare",
    icon: Users,
    blurb: "Partners who help us extend learning and service beyond the campus walls.",
  },
};

const CATEGORY_ORDER = ["DEGREE_AFFILIATION", "REGULATORY", "CLINICAL", "COMMUNITY"];

function relationshipTone(category: string): string {
  switch (category) {
    case "DEGREE_AFFILIATION":
      return "border-gold/40 bg-gold/10 text-foreground";
    case "REGULATORY":
      return "border-border bg-muted text-foreground";
    case "CLINICAL":
      return "border-pine/25 bg-pine/5 text-foreground dark:bg-pine/20";
    default:
      return "border-border bg-parchment text-foreground dark:bg-card";
  }
}

export default async function RecognitionPage() {
  /* CMS-driven with static fallback — admin can unpublish any relationship */
  let rows: RecognitionRow[];
  try {
    const published = await db.recognition.findMany({
      where: { isPublished: true },
      orderBy: { sortOrder: "asc" },
    });
    rows = published;
  } catch {
    rows = [];
  }

  const grouped = CATEGORY_ORDER.map((cat) => ({
    category: cat,
    items: rows.filter((r) => r.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <PageHero
        eyebrow="Institutional Trust"
        title="Recognition & Affiliations"
        accentWords={["Affiliations"]}
        description="Every Pine Hills credential rests on official relationships: the university that awards our degrees, the councils that regulate our professions, and the hospitals that train our students. We name each relationship precisely — and only where it officially exists."
        image="/real-assets/campus-inhas.jpg"
        breadcrumb={[{ label: "Institution", href: "/about" }, { label: "Recognition & Affiliations", href: "/recognition" }]}
      />

      {/* Category map */}
      <section className="border-b border-border bg-background">
        <div className="container-editorial flex flex-wrap gap-2.5 py-6">
          {grouped.map((g) => {
            const meta = CATEGORY_META[g.category];
            const Icon = meta?.icon ?? Building2;
            return (
              <a
                key={g.category}
                href={`#${g.category.toLowerCase()}`}
                className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-border bg-background px-5 text-[13px] font-semibold transition-all hover:border-gold"
              >
                <Icon className="h-4 w-4 text-gold" />
                {meta?.label ?? g.category}
                <span className="font-mono-label text-[9px] text-muted-foreground">{g.items.length}</span>
              </a>
            );
          })}
        </div>
      </section>

      {grouped.map((group, gi) => {
        const meta = CATEGORY_META[group.category];
        const Icon = meta?.icon ?? Building2;
        return (
          <section
            key={group.category}
            id={group.category.toLowerCase()}
            className={`scroll-mt-28 ${gi % 2 === 1 ? "bg-parchment dark:bg-card" : "bg-background"}`}
          >
            <div className="container-editorial py-16 lg:py-20">
              <SectionHead
                eyebrow={`0${gi + 1} — Recognition category`}
                title={meta?.label ?? group.category}
                accentWords={[]}
                body={meta?.blurb}
              />

              <StaggerGroup className="mt-10 grid gap-5 lg:grid-cols-2">
                {group.items.map((r) => (
                  <StaggerItem key={r.id} className="h-full">
                    <article
                      id={r.shortName.toLowerCase().replace(/[^a-z0-9]/g, "")}
                      className="group flex h-full scroll-mt-32 flex-col overflow-hidden rounded-[22px] border border-border bg-background transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.1)]"
                    >
                      <div className="flex items-start gap-5 p-6 sm:p-7">
                        {r.logoUrl ? (
                          <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-border bg-white p-2 shadow-sm">
                            <Image src={r.logoUrl} alt={`${r.name} logo`} width={56} height={56} className="object-contain" />
                          </span>
                        ) : (
                          <span className="display-tight grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-pine text-lg text-gold">
                            {r.shortName.slice(0, 3)}
                          </span>
                        )}
                        <div className="min-w-0 flex-1">
                          <span className={`inline-block rounded-full border px-3 py-1 font-mono-label text-[8.5px] uppercase tracking-[0.12em] ${relationshipTone(r.category)}`}>
                            {r.relationshipType}
                          </span>
                          <h3 className="mt-2.5 text-[18px] font-bold leading-snug text-foreground">{r.name}</h3>
                          <p className="font-mono-label mt-1 text-[9px] text-gold">{r.shortName}</p>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col px-6 pb-6 sm:px-7 sm:pb-7">
                        <p className="text-[13.5px] leading-relaxed text-muted-foreground">{r.description}</p>
                        {r.detail ? (
                          <p className="mt-3 flex-1 border-l-2 border-gold/50 pl-4 text-[12.5px] leading-relaxed text-muted-foreground/90">
                            {r.detail}
                          </p>
                        ) : (
                          <div className="flex-1" />
                        )}

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                          <span className="inline-flex items-center gap-1.5 font-mono-label text-[9px] text-muted-foreground">
                            <CalendarCheck className="h-3.5 w-3.5 text-gold" />
                            {r.verifiedAt
                              ? `Relationship verified ${new Date(r.verifiedAt).toLocaleDateString("en-GB", { month: "short", year: "numeric" })}`
                              : "Verification on record with the Registrar Office"}
                          </span>
                          {r.websiteUrl && (
                            <a
                              href={r.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/link inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border px-4 text-[12px] font-semibold transition-all hover:border-gold hover:text-gold"
                            >
                              Official website
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </section>
        );
      })}

      {/* Clinical partner photo strip */}
      <Reveal>
        <section className="bg-background">
          <div className="container-editorial grid gap-4 py-16 sm:grid-cols-3">
            {[
              { src: "/real-assets/event-1.webp", label: "Ayub Teaching Hospital — student cohort" },
              { src: "/real-assets/event-3.webp", label: "Ward rotation — supervised patient care" },
              { src: "/real-assets/event-5.webp", label: "Anesthesia technology students — AMC" },
            ].map((img) => (
              <figure key={img.src} className="card-media group relative aspect-[4/5] overflow-hidden rounded-[22px] border border-border sm:aspect-[3/4]">
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 font-mono-label text-[9px] text-white/90">
                  {img.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Precision statement */}
      <section className="bg-parchment dark:bg-card">
        <div className="container-editorial py-14">
          <div className="mx-auto max-w-3xl rounded-[22px] border border-border bg-background p-8 text-center">
            <ShieldCheck className="mx-auto h-7 w-7 text-gold" />
            <h2 className="mt-4 text-[19px] font-bold text-foreground">How we describe our relationships</h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Affiliated with</strong> is used only for the degree-awarding university.{" "}
              <strong className="text-foreground">Recognized by</strong> is used only for regulatory and professional bodies.{" "}
              <strong className="text-foreground">Clinical training relationship</strong> describes hospital placements. No organization
            listed here endorses Pine Hills beyond its official relationship. Each entry is maintained by the office of the Registrar and
            can be verified through the linked official sources.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {CLINICAL_PARTNERS.slice(0, 3).map((h) => (
                <span key={h.shortName} className="rounded-full border border-border px-4 py-1.5 font-mono-label text-[9px] text-muted-foreground">
                  {h.shortName} · {h.relationshipType}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
