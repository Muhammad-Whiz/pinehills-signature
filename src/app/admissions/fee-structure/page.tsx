"use client";

import { ArrowUpRight, Info, Wallet } from "lucide-react";
import Link from "next/link";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { FEE_SIMPLE, FEE_TABLES } from "@/lib/content";

export default function FeeStructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions · Fee Structure"
        title="Transparent fees. No surprises."
        accentWords={["No", "surprises."]}
        description="Complete, officially notified fee schedules for every program — semester by semester, exactly as posted at the admission office."
        image="/real-assets/campus-06.png"
        breadcrumb={[
          { label: "Admissions", href: "/admissions" },
          { label: "Fee Structure", href: "/admissions/fee-structure" },
        ]}
        cta={{ label: "Apply online", href: "/apply" }}
      />

      {/* Detailed tables */}
      <section className="bg-background">
        <div className="container-editorial space-y-16 py-20 lg:space-y-24 lg:py-28">
          <SectionHead
            eyebrow="Detailed Schedule"
            title="Semester-by-semester breakdown."
            accentWords={["breakdown."]}
            body="All figures in PKR. Exam fees are charged at actual KMU notified rates."
          />

          {FEE_TABLES.map((table, ti) => (
            <Reveal key={table.program} delay={ti * 0.05}>
              <div className="overflow-hidden rounded-[22px] border border-border">
                <div className="flex flex-wrap items-center justify-between gap-3 bg-pine px-6 py-5 text-white lg:px-8">
                  <h3 className="display-tight text-xl lg:text-2xl">{table.program}</h3>
                  <span className="rounded-full bg-gold px-4 py-1.5 font-mono-label text-[9px] text-ink">
                    {table.semesters} semesters
                  </span>
                </div>
                <div className="overflow-x-auto bg-parchment dark:bg-card">
                  <table className="w-full min-w-[760px] text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="sticky left-0 bg-parchment px-6 py-4 font-mono-label text-[9px] text-muted-foreground dark:bg-card">
                          Particulars
                        </th>
                        {Array.from({ length: table.semesters }).map((_, i) => (
                          <th key={i} className="px-4 py-4 text-center font-mono-label text-[9px] text-muted-foreground">
                            S{i + 1}
                          </th>
                        ))}
                        <th className="bg-gold/10 px-5 py-4 text-center font-mono-label text-[9px] text-foreground">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/70">
                      {table.rows.map((row) => (
                        <tr key={row[0]} className="transition-colors hover:bg-background">
                          <td className="sticky left-0 bg-parchment px-6 py-3.5 font-medium text-foreground dark:bg-card">
                            {row[0]}
                          </td>
                          {row.slice(1, table.semesters + 1).map((cell, ci) => (
                            <td
                              key={ci}
                              className={`px-4 py-3.5 text-center tabular-nums ${
                                cell && cell !== "—" && cell !== "–" && !cell.includes("notified")
                                  ? "text-foreground"
                                  : "text-muted-foreground/50"
                              } ${cell.includes("notified") ? "min-w-[180px] text-[11px] italic" : ""}`}
                            >
                              {cell || "—"}
                            </td>
                          ))}
                          <td className="bg-gold/10 px-5 py-3.5 text-center font-semibold tabular-nums text-foreground">
                            {row[table.semesters + 1] || "—"}
                          </td>
                        </tr>
                      ))}
                      <tr className="border-t-2 border-gold/40 bg-background font-bold">
                        <td className="sticky left-0 bg-background px-6 py-4 text-[14px] text-foreground">Grand Total</td>
                        {table.total.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-4 py-4 text-center tabular-nums text-foreground ${
                              ci === table.total.length - 1 ? "bg-gold/15 text-[14px]" : ""
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Simple fee cards */}
      <section className="bg-parchment dark:bg-card">
        <div className="container-editorial py-20 lg:py-28">
          <SectionHead
            eyebrow="Diploma Programs"
            title="Simple schedules for diplomas."
            accentWords={["diplomas."]}
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {FEE_SIMPLE.map((fee, i) => (
              <Reveal key={fee.program} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-[22px] border border-border bg-background p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_50px_rgba(0,0,0,0.1)]">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/12 text-gold">
                    <Wallet className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[16.5px] font-bold leading-snug text-foreground">{fee.program}</h3>
                  <dl className="mt-5 flex-1 divide-y divide-border">
                    {fee.rows.map(([k, v]) => (
                      <div key={k} className="flex items-start justify-between gap-4 py-3">
                        <dt className="text-[13px] text-muted-foreground">{k}</dt>
                        <dd className="whitespace-nowrap text-right text-[13px] font-semibold text-foreground">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <div className="mt-10 flex items-start gap-4 rounded-[22px] border border-gold/40 bg-gold/8 p-6">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <p className="text-[13.5px] leading-relaxed text-foreground">
                <strong>Scholarships</strong> are available for deserving undergraduate and graduate students. Contact the
                admission office at{" "}
                <a href="tel:+923405999665" className="font-semibold underline decoration-gold underline-offset-4">
                  +92 340 599 9665
                </a>{" "}
                or{" "}
                <Link href="/contact" className="font-semibold underline decoration-gold underline-offset-4">
                  send us a message
                </Link>{" "}
                for the current scholarship policy.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Questions about fees or scholarships?"
        body="Our admission office answers every question — Monday to Saturday, 8 AM to 3 PM."
        primary={{ label: "Contact admissions", href: "/contact" }}
        secondary={{ label: "Apply online", href: "/apply" }}
      />
    </>
  );
}
