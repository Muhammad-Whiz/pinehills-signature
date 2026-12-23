"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Compass, Eye, HeartHandshake, Target } from "lucide-react";
import Image from "next/image";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { TiltCard } from "@/components/site/tilt-card";
import { BOARD, LEADERS, MISSION, VISION } from "@/lib/content";

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Compassion First",
    body: "Every lesson is anchored in empathy — we train professionals who treat people, not just conditions.",
  },
  {
    icon: Target,
    title: "Clinical Excellence",
    body: "Rigorous skill standards, honest assessment, and real hospital exposure from the earliest semesters.",
  },
  {
    icon: Compass,
    title: "Integrity & Ethics",
    body: "Professional ethics and discipline are taught, modeled, and expected — in class and on the ward.",
  },
  {
    icon: Building2,
    title: "Community Impact",
    body: "From Abbottabad to all of KPK, our graduates carry healthcare where it is needed most.",
  },
];

function LeadershipCard({ leader, index }: { leader: (typeof LEADERS)[number]; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <TiltCard intensity={6}>
        <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-background transition-all duration-500 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
          {/* Real portrait — from pinehills.edu.pk */}
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={leader.photo}
              alt={`${leader.name} — ${leader.role}, Pine Hills INAHS`}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine/95 via-pine/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
              <div>
                <p className="font-mono-label text-[9.5px] text-gold">{leader.role}</p>
                <h3 className="display-tight mt-1 text-[20px] text-white">{leader.name}</h3>
                <p className="mt-0.5 text-[12px] text-white/60">{leader.experience}</p>
              </div>
              <span className="display-tight grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold text-[15px] text-ink shadow-lg">
                {leader.initials}
              </span>
            </div>
          </div>
          <div className="flex flex-1 flex-col p-7">
            <p className="text-[14.5px] italic leading-relaxed text-muted-foreground">“{leader.message}”</p>
            <p className="mt-5 border-t border-border pt-4 text-[13px] font-semibold text-foreground">
              {leader.name}
              <span className="ml-2 font-normal text-muted-foreground">· {leader.role}</span>
            </p>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us · INAHS Abbottabad"
        title="Founded on a 40-year dream of care."
        accentWords={["dream"]}
        description="Pine Hills Institute of Nursing and Allied Health Sciences was established in 2021 to advance nursing and allied health education — a center of excellence where knowledge, skill, and compassion come together."
        image="/real-assets/campus-wide.jpg"
        breadcrumb={[{ label: "About", href: "/about" }]}
        cta={{ label: "Meet our programs", href: "/academics" }}
      />

      {/* Mission & Vision — dark pine band */}
      <section className="bg-pine text-white grain dark:bg-pine-deep">
        <div className="container-editorial relative grid gap-5 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <div className="h-full rounded-[22px] border border-white/10 bg-white/[0.04] p-8 lg:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/15 text-gold">
                <Target className="h-5.5 w-5.5" />
              </span>
              <h2 className="display-tight mt-6 text-2xl lg:text-3xl">Our Mission</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">{MISSION}</p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="h-full rounded-[22px] border border-white/10 bg-white/[0.04] p-8 lg:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/15 text-gold">
                <Eye className="h-5.5 w-5.5" />
              </span>
              <h2 className="display-tight mt-6 text-2xl lg:text-3xl">Our Vision</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/65">{VISION}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-background">
        <div className="container-editorial py-20 lg:py-28">
          <SectionHead
            align="center"
            eyebrow="What We Stand For"
            title="Values that shape every graduate."
            accentWords={["Values"]}
          />
          <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <StaggerItem key={v.title} className="h-full">
                <div className="group h-full rounded-2xl border border-border bg-parchment p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:bg-background hover:shadow-[0_18px_50px_rgba(0,0,0,0.1)] dark:bg-card">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/12 text-gold transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <v.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[16px] font-bold text-foreground">{v.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">{v.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* History */}
      <section id="history" className="scroll-mt-24 bg-parchment dark:bg-card">
        <div className="container-editorial py-20 lg:py-24">
          <SectionHead
            eyebrow="Our History"
            title="A dream four decades in the making."
            accentWords={["making."]}
            body="Pine Hills stands on a lifetime of educational leadership — and a focused mission to bring world-class healthcare education to Abbottabad."
          />
          <div className="relative mt-14">
            {/* timeline rail */}
            <div aria-hidden className="absolute left-[19px] top-2 bottom-2 w-px bg-border md:left-1/2" />
            <ol className="space-y-8">
              {[
                {
                  year: "1980s",
                  title: "Four decades in education",
                  body: "Mr. Mushtaq Ahmed Ghani begins a career in education that will span more than forty years — building the philosophy, discipline and community trust that Pine Hills is founded upon.",
                },
                {
                  year: "2021",
                  title: "Pine Hills INAHS is established",
                  body: "Pine Hills Institute of Nursing & Allied Health Sciences opens in Abbottabad with a vision to bridge the gap between theory and compassionate clinical practice.",
                },
                {
                  year: "Affiliation",
                  title: "Khyber Medical University",
                  body: "The institute becomes affiliated with KMU Peshawar — degrees, examinations and academic standards anchored in the public-sector medical university of Khyber Pakhtunkhwa.",
                },
                {
                  year: "Growth",
                  title: "Two faculties, eight programmes",
                  body: "Nursing and Allied Health Sciences grow into full faculties — from the flagship BS Nursing to Radiology, Anesthesia and Surgical technology, with clinical training at Ayub Medical Complex, DHQ and IDC.",
                },
                {
                  year: "Today",
                  title: "A tradition of ceremony & service",
                  body: "The capping ceremony and Nightingale Pledge now mark the beginning of every cohort's journey — before families, faculty and clinical partners.",
                },
              ].map((item, i) => (
                <motion.li
                  key={item.year}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.05 * i, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative grid gap-3 pl-14 md:grid-cols-2 md:gap-12 md:pl-0 ${i % 2 === 1 ? "md:text-left" : ""}`}
                >
                  <span
                    aria-hidden
                    className="absolute left-[11px] top-2 h-[17px] w-[17px] rounded-full border-[3px] border-gold bg-background md:left-1/2 md:-translate-x-1/2"
                  />
                  <div className={i % 2 === 1 ? "md:order-2 md:pl-14" : "md:pr-14 md:text-right"}>
                    <span className="font-mono-label rounded-full border border-border bg-background px-3.5 py-1.5 text-[9.5px] text-gold">
                      {item.year}
                    </span>
                    <h3 className="mt-3 text-[18px] font-bold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                  <div className="hidden md:block" />
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Leadership messages */}
      <section id="leadership" className="scroll-mt-24 bg-parchment dark:bg-card">
        <div className="container-editorial py-20 lg:py-28">
          <SectionHead
            eyebrow="Leadership"
            title="Messages from our visionaries."
            accentWords={["visionaries."]}
            body="The minds leading our journey — with over four decades of combined devotion to education."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {LEADERS.map((leader, i) => (
              <LeadershipCard key={leader.name} leader={leader} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Board of Governors */}
      <section id="governance" className="scroll-mt-24 bg-background">
        <div className="container-editorial py-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
            <div>
              <SectionHead
                eyebrow="Governance"
                title="Board of Governors."
                accentWords={["Governors."]}
                body="Distinguished educators, healthcare leaders, and regulators who keep Pine Hills accountable to the highest standards."
              />
              <Reveal delay={0.2}>
                <div className="mt-8 overflow-hidden rounded-2xl border border-border">
                  <Image
                    src="/real-assets/nursing-college.jpg"
                    alt="Pine Hills lecture hall"
                    width={800}
                    height={533}
                    className="h-56 w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <ol className="divide-y divide-border overflow-hidden rounded-[22px] border border-border bg-parchment dark:bg-card">
                {BOARD.map((member, i) => (
                  <motion.li
                    key={member.name}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-center gap-5 px-6 py-5 transition-colors hover:bg-background"
                  >
                    <span className="font-mono-label w-8 shrink-0 text-[10px] text-gold">{String(i + 1).padStart(2, "0")}</span>
                    <div className="flex-1">
                      <p className="text-[15px] font-semibold text-foreground">{member.name}</p>
                      <p className="mt-0.5 text-[12.5px] text-muted-foreground">{member.designation}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-transparent transition-colors group-hover:text-gold" />
                  </motion.li>
                ))}
              </ol>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
