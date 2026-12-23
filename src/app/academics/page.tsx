"use client";

import { ArrowRight, ArrowUpRight, Clock, GraduationCap, Wallet } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { TrustMarquee } from "@/components/site/trust-marquee";
import { DEPARTMENTS, PROGRAMS } from "@/lib/content";

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Two faculties, eight paths into healthcare."
        accentWords={["healthcare."]}
        description="Every program at Pine Hills is KMU-affiliated, clinically grounded, and taught by faculty who have spent their careers in hospitals and classrooms alike."
        image="/real-assets/nursing-college.jpg"
        breadcrumb={[{ label: "Academics", href: "/academics" }]}
        cta={{ label: "How to apply", href: "/admissions" }}
      />

      <TrustMarquee />

      {/* Departments */}
      <section className="bg-background">
        <div className="container-editorial py-20 lg:py-28">
          <SectionHead
            eyebrow="Departments"
            title="Choose your calling."
            accentWords={["calling."]}
            body="Whether you see yourself at the bedside or behind the imaging screen, there is a rigorous, respected path waiting here."
          />

          <div className="mt-14 space-y-16">
            {DEPARTMENTS.map((dept, di) => (
              <div key={dept.slug} className={`grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-14 ${di % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                {/* Dept intro card */}
                <Reveal>
                  <div className="sticky top-32">
                    <Link
                      href={`/academics/${dept.slug}`}
                      className="group relative block overflow-hidden rounded-[22px] bg-pine text-white dark:border dark:border-border"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={dept.image}
                          alt={dept.name}
                          fill
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover opacity-55 transition-all duration-700 group-hover:scale-105 group-hover:opacity-70"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/30 to-transparent" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-7">
                        <p className="font-mono-label text-[10px] text-gold">Department {String(di + 1).padStart(2, "0")}</p>
                        <h3 className="display-tight mt-2 text-2xl lg:text-3xl">{dept.name}</h3>
                        <p className="mt-2 text-[13.5px] text-white/70">{dept.tagline}</p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold">
                          Department overview
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  </div>
                </Reveal>

                {/* Program rows — Cohere rule-separated list */}
                <div className="divide-y divide-border overflow-hidden rounded-[22px] border border-border bg-parchment dark:bg-card">
                  {dept.programs.map((p, pi) => (
                    <Reveal key={p.slug} delay={pi * 0.06}>
                      <Link
                        href={`/academics/${dept.slug}#${p.slug}`}
                        className="group flex items-center gap-6 px-6 py-6 transition-colors hover:bg-background lg:px-8"
                      >
                        <span className="font-mono-label hidden w-9 shrink-0 text-[10px] text-gold sm:block">
                          {String(pi + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h4 className="text-[16.5px] font-bold text-foreground transition-colors group-hover:text-gold lg:text-[18px]">
                            {p.name}
                          </h4>
                          <p className="mt-1.5 line-clamp-1 text-[13px] text-muted-foreground">{p.eligibility}</p>
                          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5">
                            <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
                              <Clock className="h-3.5 w-3.5 text-gold" /> {p.duration}
                            </span>
                            <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
                              <Wallet className="h-3.5 w-3.5 text-gold" /> {p.feeTotal}
                            </span>
                            <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-muted-foreground">
                              <GraduationCap className="h-3.5 w-3.5 text-gold" /> {p.level}
                            </span>
                          </div>
                        </div>
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="bg-parchment dark:bg-card">
        <div className="container-editorial py-20 lg:py-24">
          <SectionHead
            align="center"
            eyebrow="At a Glance"
            title="Every program, one standard: excellence."
            accentWords={["excellence."]}
          />
          <StaggerGroup className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PROGRAMS.map((p) => (
              <StaggerItem key={p.slug}>
                <Link
                  href={`/academics/${p.department === "Nursing" ? "nursing" : "allied-health"}#${p.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-background p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
                >
                  <span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-gold/12 font-mono-label text-[10px] text-gold">
                    {p.department === "Nursing" ? "N" : "AH"}
                  </span>
                  <span className="mt-3 text-[13px] font-bold leading-tight text-foreground">{p.name}</span>
                  <span className="mt-1.5 text-[11px] text-muted-foreground">{p.duration}</span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
