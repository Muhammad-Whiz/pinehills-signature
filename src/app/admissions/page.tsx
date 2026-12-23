"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarRange,
  CheckCircle2,
  ClipboardList,
  FileText,
  PenLine,
  Send,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { TiltCard } from "@/components/site/tilt-card";
import { ADMISSION_SCHEDULE, APPLY_STEPS, DEPARTMENTS, PROGRAMS, REQUIRED_DOCS } from "@/lib/content";

const STEP_ICONS = [FileText, PenLine, Send, ClipboardList, Trophy];

const CRITERIA_NOTES = [
  {
    program: "BS Nursing (4 Years)",
    rows: [
      ["Eligibility", "F.Sc (Pre-Medical) with at least 50% marks"],
      ["Age limit", "17 – 35 years"],
    ],
  },
  {
    program: "Post RN BSN (2 Years)",
    rows: [
      ["Eligibility", "Diploma in General Nursing"],
      ["Experience", "One year after midwifery / specialization"],
      ["Registration", "Valid PNC registration"],
    ],
  },
  {
    program: "CNA Diploma",
    rows: [
      ["Eligibility", "Matric with Science"],
      ["Age limit", "15 – 30 years"],
    ],
  },
  {
    program: "LHV Diploma",
    rows: [
      ["Eligibility", "Matric with Science (Biology preferred)"],
      ["Open to", "Female candidates only"],
    ],
  },
  {
    program: "BS Radiology · Surgical · Anesthesia (4 Years)",
    rows: [
      ["Eligibility", "F.Sc (Pre-Medical) with minimum 50% marks"],
      ["Age limit", "17 – 35 years"],
    ],
  },
  {
    program: "B-Pharmacy (2 Years Diploma)",
    rows: [
      ["Eligibility", "F.Sc (Pre-Medical) with minimum 50% marks"],
      ["Age limit", "17 – 35 years"],
    ],
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions · Fall 2026"
        title="Your white coat starts with one form."
        accentWords={["one", "form."]}
        description="We've made admission at INAHS Abbottabad simple, transparent, and merit-based — five steps between you and your healthcare career."
        image="/real-assets/campus-1.webp"
        breadcrumb={[{ label: "Admissions", href: "/admissions" }]}
        cta={{ label: "Start online application", href: "/apply" }}
      />

      {/* 5 steps — Uber editorial numbered rows */}
      <section className="bg-background">
        <div className="container-editorial py-20 lg:py-28">
          <SectionHead
            eyebrow="How to Apply"
            title="Five steps. Zero confusion."
            accentWords={["Zero", "confusion."]}
            body="At INAHS Abbottabad, the admission process is simple and transparent so students can easily apply to their desired programs."
          />
          <div className="mt-14 divide-y divide-border border-y border-border">
            {APPLY_STEPS.map((step, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group grid gap-3 py-7 transition-colors sm:grid-cols-[90px_1fr_auto] sm:items-center sm:gap-8 lg:py-8"
                >
                  <span className="display-hero text-[34px] text-border transition-colors duration-500 group-hover:text-gold sm:text-[44px]">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-3 text-[18px] font-bold text-foreground lg:text-[21px]">
                      <Icon className="h-5 w-5 text-gold" />
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">{step.body}</p>
                  </div>
                  <ArrowUpRight className="hidden h-6 w-6 text-transparent transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold sm:block" />
                </motion.div>
              );
            })}
          </div>

          {/* Required docs strip */}
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col gap-5 rounded-[22px] border border-border bg-parchment p-7 dark:bg-card lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono-label text-[10px] text-gold">Required documents</p>
                <p className="mt-2 text-[17px] font-bold text-foreground">Attested copies — bring them all on day one.</p>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {REQUIRED_DOCS.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-[12.5px] font-medium text-foreground"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-gold" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Criteria */}
      <section id="criteria" className="scroll-mt-28 bg-parchment dark:bg-card">
        <div className="container-editorial py-20 lg:py-28">
          <SectionHead
            eyebrow="Admission Criteria"
            title="Strictly merit. Always transparent."
            accentWords={["merit."]}
            body="Admissions at INAHS are based on merit in line with the standards of nursing and allied health education."
          />
          <StaggerGroup className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CRITERIA_NOTES.map((c) => (
              <StaggerItem key={c.program} className="h-full">
                <TiltCard intensity={5}>
                  <div className="h-full rounded-[22px] border border-border bg-background p-6 transition-all duration-500 hover:border-gold hover:shadow-[0_18px_50px_rgba(0,0,0,0.1)]">
                    <h3 className="text-[16px] font-bold text-foreground">{c.program}</h3>
                    <dl className="mt-5 space-y-4">
                      {c.rows.map(([k, v]) => (
                        <div key={k} className="border-l-2 border-gold/50 pl-4">
                          <dt className="font-mono-label text-[9px] text-muted-foreground">{k}</dt>
                          <dd className="mt-1 text-[13.5px] font-medium leading-snug text-foreground">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Schedule — split dark tile */}
      <section className="bg-background">
        <div className="container-editorial py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <SectionHead
                eyebrow="Admission Schedule"
                title="Two intakes a year. Plan ahead."
                accentWords={["Plan", "ahead."]}
                body="The admission schedule at INAHS Abbottabad is announced every year through official notifications, our website, and social media channels."
              />
              <Reveal delay={0.2}>
                <div className="mt-8 space-y-3">
                  {[
                    "Admission forms must be submitted before the deadline.",
                    "Late applications will not be entertained.",
                    "Merit lists will be displayed on the notice board and website.",
                  ].map((note) => (
                    <p key={note} className="flex items-start gap-3 text-[14px] text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                      {note}
                    </p>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="card-media relative mt-10 aspect-[16/9] hidden lg:block">
                  <Image
                    src="/real-assets/nursing-college.jpg"
                    alt="Students at Pine Hills orientation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-void/40 to-transparent" />
                </div>
              </Reveal>
            </div>

            <div className="space-y-4">
              {ADMISSION_SCHEDULE.map((s, i) => (
                <Reveal key={s.intake} delay={i * 0.1}>
                  <div
                    className={`rounded-[22px] p-7 lg:p-8 ${
                      i === 1 ? "bg-gold text-ink" : "bg-pine text-white dark:border dark:border-border"
                    }`}
                  >
                    <p className="flex items-center gap-2.5 font-mono-label text-[10px] opacity-75">
                      <CalendarRange className="h-4 w-4" />
                      {s.intake}
                    </p>
                    <dl className="mt-5 divide-y divide-current/15">
                      {s.rows.map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between py-3.5">
                          <dt className="text-[13.5px] opacity-70">{k}</dt>
                          <dd className="text-[15px] font-bold">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.2}>
                <Link
                  href="/apply"
                  className="group flex min-h-14 items-center justify-between rounded-[22px] border-2 border-dashed border-gold/60 bg-gold/5 px-7 transition-colors hover:border-gold hover:bg-gold/10"
                >
                  <span className="text-[15px] font-bold text-foreground">Ready? Apply online in 5 minutes.</span>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-ink transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </span>
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Program quick links */}
      <section className="bg-parchment dark:bg-card">
        <div className="container-editorial py-16 lg:py-20">
          <SectionHead align="center" eyebrow="Programs" title="Find your program's requirements." accentWords={["requirements."]} />
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {PROGRAMS.map((p) => (
              <Link
                key={p.slug}
                href={`/academics/${p.department === "Nursing" ? "nursing" : "allied-health"}#${p.slug}`}
                className="group flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-[13px] font-medium transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
              >
                {p.name}
                <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-gold" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
