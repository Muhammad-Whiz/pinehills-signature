"use client";

import { Eye, FileCheck2, Globe, Mail, MapPin, Phone, Target } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { COLLEGE, QEC_CONTENT, QEC_STAFF } from "@/lib/content";

export default function QecPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality Enhancement Cell"
        title="Quality is not an act. It is a system."
        accentWords={["system."]}
        description="Established in 2024 under the umbrella of the Quality Assurance Agency of Khyber Medical University, Peshawar and the Higher Education Commission."
        image="/real-assets/campus-event-1.jpg"
        breadcrumb={[{ label: "QEC", href: "/qec" }]}
      />

      {/* About + vision/mission */}
      <section className="bg-background">
        <div className="container-editorial grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:py-28">
          <div>
            <SectionHead eyebrow="About QEC" title="A quality culture, by design." accentWords={["design."]} />
            <Reveal delay={0.15}>
              <p className="mt-6 text-[15.5px] leading-relaxed text-muted-foreground">{QEC_CONTENT.about}</p>
            </Reveal>
          </div>
          <div className="space-y-5">
            <Reveal delay={0.1}>
              <div className="rounded-[22px] border border-border bg-parchment p-7 dark:bg-card">
                <div className="flex items-center gap-3">
                  <Eye className="h-5 w-5 text-gold" />
                  <p className="font-mono-label text-[10px] text-muted-foreground">Vision</p>
                </div>
                <p className="mt-4 text-[14px] leading-relaxed text-foreground/85">{QEC_CONTENT.vision}</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="rounded-[22px] border border-border bg-parchment p-7 dark:bg-card">
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-gold" />
                  <p className="font-mono-label text-[10px] text-muted-foreground">Mission</p>
                </div>
                <p className="mt-4 text-[14px] leading-relaxed text-foreground/85">{QEC_CONTENT.mission}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Objectives + Functions */}
      <section className="bg-pine text-white dark:bg-pine-deep">
        <div className="container-editorial grid gap-16 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <SectionHead
              dark
              eyebrow="Objectives"
              title="What QEC exists to do."
              accentWords={["do."]}
            />
            <StaggerGroup className="mt-8 space-y-4">
              {QEC_CONTENT.objectives.map((obj, i) => (
                <StaggerItem key={i}>
                  <div className="flex gap-4 rounded-[18px] border border-white/10 bg-white/5 p-5">
                    <span className="font-mono-label text-[20px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-[13.5px] leading-relaxed text-white/80">{obj}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
          <div>
            <SectionHead
              dark
              eyebrow="Functions of QEC"
              title="How QEC operates."
              accentWords={["operates."]}
            />
            <StaggerGroup className="mt-8 space-y-4">
              {QEC_CONTENT.functions.map((fn, i) => (
                <StaggerItem key={i}>
                  <div className="flex gap-4 rounded-[18px] border border-white/10 bg-white/5 p-5">
                    <span className="font-mono-label text-[20px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-[13.5px] leading-relaxed text-white/80">{fn}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="bg-background">
        <div className="container-editorial py-20 lg:py-28">
          <SectionHead eyebrow="Team" title="QEC Staff." accentWords={["Staff."]} body="The people responsible for quality at Pine Hills." />
          <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QEC_STAFF.map((member) => (
              <StaggerItem key={member.name}>
                <div className="flex items-center gap-4 rounded-[18px] border border-border bg-parchment p-5 dark:bg-card">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/12 font-mono-label text-[14px] text-gold">
                    {member.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-foreground">{member.name}</p>
                    <p className="mt-0.5 text-[12px] text-muted-foreground">{member.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Survey proformas */}
          <Reveal delay={0.15}>
            <div className="mt-14 overflow-hidden rounded-[22px] border border-border bg-parchment dark:bg-card">
              <div className="border-b border-border bg-background px-7 py-5 dark:bg-void/40">
                <p className="display-tight text-xl text-foreground">Survey Proformas</p>
              </div>
              <div className="grid gap-x-8 gap-y-3 p-7 sm:grid-cols-2 lg:grid-cols-4">
                {QEC_CONTENT.surveyProformas.map((form) => (
                  <div key={form} className="flex items-center gap-2.5 text-[13.5px] text-foreground/80">
                    <FileCheck2 className="h-4 w-4 shrink-0 text-gold" />
                    {form}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.2}>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: Phone, label: "Phone", value: COLLEGE.phone },
                { icon: Mail, label: "Email", value: COLLEGE.email },
                { icon: MapPin, label: "Address", value: "QEC, Pine Hills INAHS, Abbottabad" },
                { icon: Globe, label: "Website", value: "pinehills.edu.pk" },
              ].map((item) => (
                <div key={item.label} className="rounded-[18px] border border-border bg-parchment p-6 dark:bg-card">
                  <item.icon className="h-5 w-5 text-gold" />
                  <p className="font-mono-label mt-4 text-[10px] text-muted-foreground">{item.label}</p>
                  <p className="mt-1.5 text-[13.5px] font-semibold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
