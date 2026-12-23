"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CalendarDays,
  GraduationCap,
  HeartPulse,
  LibraryBig,
  Microscope,
  Play,
  Sparkles,
  Stethoscope,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Counter } from "@/components/site/counter";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal, StaggerGroup, StaggerItem, WordsReveal } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { TiltCard } from "@/components/site/tilt-card";
import { TrustMarquee } from "@/components/site/trust-marquee";
import { campaignStatusLine, useCampaign } from "@/components/site/campaign-context";
import { COLLEGE, CLINICAL_PARTNERS, DEPARTMENTS, LEADERS, NEWS, RECOGNITION, STATS, VIDEOS, WHY } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

const WHY_ICONS: Record<string, React.ElementType> = {
  award: Award,
  teachers: Users,
  stethoscope: Stethoscope,
  building: Building2,
  star: Sparkles,
};

/* ============================== HERO ============================== */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-void text-white">
      {/* Video backdrop */}
      <motion.div style={reduce ? undefined : { scale: videoScale, y: videoY }} className="absolute inset-0">
        <img
          src="/real-assets/campus-wide.jpg"
          alt="Pine Hills Institute of Nursing & Allied Health Sciences, Abbottabad"
          className="h-full w-full object-cover"
        />
      </motion.div>
      {/* Cinematic gradients */}
      <div className="absolute inset-0 bg-void/25" />
      <div className="absolute inset-0 bg-gradient-to-r from-void/85 via-void/55 to-void/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-void/45" />

      <motion.div style={reduce ? undefined : { opacity: contentOpacity, y: contentY }} className="container-editorial relative flex h-full flex-col">
        <div className="flex flex-1 flex-col justify-center pb-24 pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-ring" />
              <span className="font-mono-label text-[10px] text-white/90">KMU Affiliated · Est. {COLLEGE.founded}</span>
            </span>
            <span className="hidden rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono-label text-[10px] text-white/90 backdrop-blur-md sm:block">
              Abbottabad, Pakistan
            </span>
          </motion.div>

          <h1 className="display-hero mt-7 max-w-4xl text-[clamp(44px,8.4vw,96px)]">
            <WordsReveal text="Where compassion" delay={0.35} />
            <br />
            <WordsReveal text="meets excellence." delay={0.55} accentWords={["excellence"]} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.95, ease: EASE }}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/75"
          >
            {COLLEGE.fullName} — transforming healthcare education in Abbottabad with eight KMU-affiliated programs across
            Nursing &amp; Allied Health Sciences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/apply"
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 text-[15px] font-semibold text-ink transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_12px_40px_rgba(240,165,0,0.4)]"
            >
              Apply Online
              <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/academics"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/30 px-7 text-[15px] font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white hover:bg-white hover:text-ink"
            >
              <Play className="h-4 w-4 fill-current" />
              Explore Programs
            </Link>
          </motion.div>
        </div>

        {/* Bottom stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25, ease: EASE }}
          className="relative z-10 mb-8 hidden grid-cols-4 divide-x divide-white/12 border-t border-white/12 pt-6 md:grid"
        >
          {STATS.map((s) => (
            <div key={s.label} className="px-6 first:pl-0 last:pr-0">
              <div className="display-tight text-3xl text-gold lg:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="font-mono-label mt-1.5 text-[9.5px] text-white/55">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 1 }}
        className="absolute bottom-8 right-8 hidden flex-col items-center gap-3 lg:flex"
        aria-hidden
      >
        <span className="font-mono-label text-[9px] text-white/50 [writing-mode:vertical-lr]">Scroll</span>
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="h-4 w-4 text-gold" />
        </motion.span>
      </motion.div>
    </section>
  );
}

/* ============================== INTRO (Apple alternating tile) ============================== */

function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={ref} className="bg-background">
      <div className="container-editorial grid gap-12 py-20 lg:grid-cols-2 lg:items-center lg:gap-20 lg:py-32">
        <div className="order-2 lg:order-1">
          <div className="relative">
            <div className="card-media relative aspect-[4/3] border border-border shadow-[0_40px_90px_rgba(0,0,0,0.22)]">
              <motion.div style={{ y: imgY }} className="absolute inset-[-8%]">
                <Image
                  src="/real-assets/campus-wide.jpg"
                  alt="Pine Hills INAHS campus, Abbottabad"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 rounded-2xl border border-border bg-background p-4 shadow-xl sm:-right-6 animate-float">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[13px] font-bold text-foreground">KMU Affiliated</p>
                  <p className="font-mono-label text-[9px] text-muted-foreground">Recognized · Credible</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHead
            eyebrow="About Pine Hills"
            title="A premier institute for the caregivers of tomorrow."
            accentWords={["caregivers"]}
            body="Welcome to Pine Hills Institute of Nursing and Allied Health Sciences (INAHS) Abbottabad — established with a vision to nurture compassionate caregivers and skilled healthcare professionals, bridging the gap between theory and practice in the ever-evolving medical world."
          />
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-ink"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link href="/admissions" className="link-sweep text-[14px] font-semibold text-foreground">
                <CampaignLine />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================== PROGRAMS ============================== */

function Programs() {
  return (
    <section className="bg-parchment dark:bg-card">
      <div className="container-editorial py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            eyebrow="Our Departments"
            title="Eight programs. Two faculties. One mission."
            accentWords={["One", "mission."]}
          />
          <Reveal delay={0.2}>
            <Link
              href="/academics"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-6 text-[14px] font-semibold transition-all hover:border-gold"
            >
              View all programs
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        {/* Department split — Uber editorial duotone */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {DEPARTMENTS.map((dept, di) => (
            <Reveal key={dept.slug} delay={di * 0.1}>
              <TiltCard intensity={5}>
                <Link
                  href={`/academics/${dept.slug}`}
                  className="group relative block overflow-hidden rounded-[22px] bg-pine text-white transition-shadow duration-500 hover:shadow-[0_30px_80px_rgba(11,31,23,0.45)] dark:bg-pine-deep dark:border dark:border-border"
                >
                  <div className="relative aspect-[16/9] overflow-hidden sm:aspect-[2/1]">
                    <Image
                      src={dept.image}
                      alt={dept.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-pine via-pine/40 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="font-mono-label text-[10px] text-gold">{dept.programs.length} Programs</p>
                    <h3 className="display-tight mt-2 text-2xl sm:text-3xl">{dept.name}</h3>
                    <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-white/70">{dept.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold">
                      View all programs
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        {/* Program chips grid */}
        <StaggerGroup className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS.flatMap((d) => d.programs).map((p) => (
            <StaggerItem key={p.slug}>
              <TiltCard intensity={6}>
                <Link
                  href={`/academics/${p.department === "Nursing" ? "nursing" : "allied-health"}#${p.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_18px_44px_rgba(0,0,0,0.1)]"
                >
                  <div>
                    <p className="font-mono-label text-[9px] text-gold">{p.level}</p>
                    <h4 className="mt-2.5 text-[15.5px] font-bold leading-snug text-foreground">{p.name}</h4>
                    <p className="mt-1.5 text-[12.5px] text-muted-foreground">{p.duration}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-3.5">
                    <span className="text-[11.5px] font-medium text-muted-foreground">{p.feeTotal}</span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                  </div>
                </Link>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/* ============================== WHY (Cohere dark band) ============================== */

function WhyPineHills() {
  return (
    <section className="bg-pine text-white grain dark:bg-pine-deep relative overflow-hidden">
      <div className="container-editorial relative py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            dark
            eyebrow="Why Pine Hills?"
            title="Excellence in nursing & allied health education."
            accentWords={["excellence"]}
            body="At Pine Hills Institute, we prepare future healthcare leaders with a strong foundation of knowledge, practical skills, and ethical values."
          />
        </div>

        <StaggerGroup className="mt-14 grid gap-px overflow-hidden rounded-[22px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {WHY.map((w) => {
            const Icon = WHY_ICONS[w.icon] ?? Sparkles;
            return (
              <StaggerItem key={w.title} className="h-full">
                <div className="group flex h-full flex-col bg-pine p-6 transition-colors duration-500 hover:bg-pine-deep dark:bg-pine-deep dark:hover:bg-black/60 lg:p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/12 text-gold transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="mt-6 text-[16.5px] font-bold leading-snug">{w.title}</h3>
                  <p className="mt-3 text-[13px] leading-relaxed text-white/55">{w.body}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Hospital partners */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {CLINICAL_PARTNERS.map((h, i) => (
            <Reveal key={h.name} delay={i * 0.08}>
              <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/12 text-gold">
                  <HeartPulse className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[14.5px] font-bold">{h.name}</p>
                  <p className="text-[11.5px] text-white/50">{h.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== CLINICAL VIDEO (Cohere media card) ============================== */

function Clinical() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const vidY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} className="bg-background">
      <div className="container-editorial grid gap-12 py-20 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20 lg:py-32">
        <div>
          <SectionHead
            eyebrow="Hands-on Clinical Training"
            title="Learn where life happens — in real hospitals."
            accentWords={["real", "hospitals."]}
            body="With strong affiliations at Ayub Medical Complex, DHQ Teaching Hospital, and IDC, our students rotate through live wards, OTs, labs, and emergency departments — developing professional confidence long before graduation."
          />
          <Reveal delay={0.2}>
            <ul className="mt-8 space-y-3.5">
              {["Live ward rotations from semester one", "Skill labs with modern simulation equipment", "Supervised by experienced clinical instructors"].map((point) => (
                <li key={point} className="flex items-start gap-3 text-[14.5px] text-foreground">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.3}>
            <Link
              href="/campus-life"
              className="group mt-9 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-ink"
            >
              Explore Campus Life
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <Reveal>
          <div className="relative">
            <div className="card-media relative aspect-[4/3] border border-border bg-void shadow-[0_40px_90px_rgba(0,0,0,0.3)]">
              <motion.img
                src="/real-assets/campus-1.webp"
                alt="Students at Pine Hills INAHS, Abbottabad"
                style={{ y: vidY }}
                className="absolute inset-[-6%] h-[112%] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <span className="rounded-full bg-white/15 px-4 py-2 font-mono-label text-[9px] text-white backdrop-blur-md">
                  Clinical Rotation · Ward Practice
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-ink">
                  <Play className="h-4 w-4 fill-current" />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================== LEADERSHIP (real photography) ============================== */

function Leadership() {
  return (
    <section id="leadership" className="bg-parchment dark:bg-card scroll-mt-24">
      <div className="container-editorial py-20 lg:py-28">
        <SectionHead
          align="center"
          eyebrow="Meet the Visionaries"
          title="The minds leading our journey."
          accentWords={["journey."]}
          body="Four decades of education leadership devoted to one dream — an institution that shapes character, compassion, and commitment."
        />
        <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-3">
          {LEADERS.map((leader) => (
            <StaggerItem key={leader.name} className="h-full">
              <TiltCard intensity={6}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-background transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.14)]">
                  {/* Real portrait — from pinehills.edu.pk */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={leader.photo}
                      alt={`${leader.name} — ${leader.role}, Pine Hills INAHS`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-void/10 to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-gold px-3 py-1.5 font-mono-label text-[8.5px] uppercase tracking-[0.14em] text-ink">
                      {leader.role}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-[17px] font-bold text-foreground">{leader.name}</h3>
                    <p className="mt-1 font-mono-label text-[9px] text-gold">{leader.experience}</p>
                    <p className="mt-4 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">
                      “{leader.message.split(". ").slice(0, 2).join(". ")}.”
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="font-mono-label text-[9px] text-muted-foreground">Leadership message</span>
                      <Link href="/about#leadership" className="link-sweep text-[12.5px] font-semibold text-foreground">
                        Full message
                      </Link>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/* ============================== RECOGNITION & AFFILIATIONS ============================== */

function Recognition() {
  return (
    <section className="relative overflow-hidden bg-pine text-white dark:bg-pine-deep">
      {/* soft ambient gold wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, #f0a500 0%, transparent 70%)" }}
      />
      <div className="container-editorial relative py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
          <div>
            <SectionHead
              eyebrow="Recognition & Affiliations"
              title="Credentials that travel with you."
              accentWords={["travel"]}
              body="Every degree and diploma is anchored in official recognition — the university that awards it, the councils that regulate it, and the hospitals that train it."
              dark
            />
            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/recognition"
                  className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-gold px-7 text-[14.5px] font-semibold text-ink transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_12px_40px_rgba(240,165,0,0.35)]"
                >
                  Explore every affiliation
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <span className="font-mono-label text-[9.5px] text-white/50">Verified relationships · precise language</span>
              </div>
            </Reveal>
          </div>

          <StaggerGroup className="grid gap-3">
            {/* Degree-affiliating university — highlighted */}
            <StaggerItem>
              <Link
                href="/recognition#kmu"
                className="group flex items-center gap-5 rounded-[22px] border border-white/12 bg-white/[0.05] p-5 backdrop-blur-sm transition-all duration-500 hover:border-gold/50 hover:bg-white/[0.09]"
              >
                <span className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-lg">
                  <Image src="/real-assets/kmu-logo-3d.png" alt="Khyber Medical University" width={56} height={52} className="object-contain" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-mono-label block text-[8.5px] text-gold">Degree-Affiliating University</span>
                  <span className="mt-1 block text-[16px] font-bold">Khyber Medical University</span>
                  <span className="mt-0.5 block text-[12px] text-white/60">Affiliated with · degree-awarding body</span>
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </StaggerItem>
            {/* Regulatory recognition chips */}
            <StaggerItem>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {RECOGNITION.filter((r) => r.shortName !== "KMU").map((r) => (
                  <Link
                    key={r.shortName}
                    href={`/recognition#${r.shortName.toLowerCase()}`}
                    className="group rounded-2xl border border-white/12 bg-white/[0.05] p-4 text-center transition-all duration-300 hover:border-gold/50 hover:bg-white/[0.09]"
                  >
                    <span className="display-tight block text-[15px] text-gold">{r.shortName}</span>
                    <span className="mt-1 block font-mono-label text-[7.5px] leading-relaxed text-white/55">Recognized by</span>
                  </Link>
                ))}
              </div>
            </StaggerItem>
            {/* Clinical education strip */}
            <StaggerItem>
              <div className="rounded-[22px] border border-white/12 bg-white/[0.05] p-5">
                <p className="font-mono-label text-[8.5px] text-gold">Clinical Education</p>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {CLINICAL_PARTNERS.map((h) => (
                    <span key={h.shortName} className="text-[13px] font-medium text-white/85">
                      {h.name}
                    </span>
                  ))}
                </div>
                <p className="mt-3 border-t border-white/10 pt-3 text-[11.5px] text-white/50">
                  Real rotations, real patients, real supervision — across tertiary, district and specialty hospitals.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}

/* ============================== CAMPUS TEASER ============================== */

function CampusTeaser() {
  return (
    <section className="bg-background">
      <div className="container-editorial py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            eyebrow="Campus Life"
            title="A campus built for focus, friendship & growth."
            accentWords={["growth."]}
          />
          <Reveal delay={0.2}>
            <Link
              href="/campus-life"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-6 text-[14px] font-semibold transition-all hover:border-gold"
            >
              Discover campus life
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <StaggerGroup className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { src: "/real-assets/campus-1.webp", label: "Students on campus", tall: true },
            { src: "/real-assets/campus-2.webp", label: "Ward skills practice", tall: false },
            { src: "/real-assets/nursing-college.jpg", label: "Lecture halls", tall: false },
            { src: "/real-assets/campus-3.webp", label: "Clinical rotations", tall: true },
          ].map((img, i) => (
            <StaggerItem key={img.src} className={img.tall ? "row-span-2" : ""}>
              <div className="card-media group relative h-full min-h-[220px] border border-border lg:min-h-[260px]">
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/55 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <span className="absolute bottom-4 left-4 font-mono-label text-[9px] text-white/90">{img.label}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Facilities row */}
        <StaggerGroup className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Building2, title: "Separate hostels", sub: "Boys & girls · 24/7 security" },
            { icon: LibraryBig, title: "Library & e-library", sub: "E-journals · Reading halls" },
            { icon: Microscope, title: "Modern skill labs", sub: "Science · Computer · Medical" },
          ].map((f) => (
            <StaggerItem key={f.title}>
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-parchment p-5 dark:bg-card">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/12 text-gold">
                  <f.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[14px] font-bold text-foreground">{f.title}</p>
                  <p className="text-[12px] text-muted-foreground">{f.sub}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/* ============================== NEWS ============================== */

function News() {
  return (
    <section className="bg-parchment dark:bg-card">
      <div className="container-editorial py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead
            eyebrow="Latest News"
            title="Insights & updates from Pine Hills."
            accentWords={["Pine", "Hills."]}
          />
          <Reveal delay={0.2}>
            <Link
              href="/news"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-6 text-[14px] font-semibold transition-all hover:border-gold"
            >
              All news
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-3">
          {NEWS.map((n) => (
            <StaggerItem key={n.slug} className="h-full">
              <Link
                href={`/news#${n.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-border bg-background transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={n.image}
                    alt={n.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1.5 font-mono-label text-[8.5px] text-ink">
                    {n.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono-label flex items-center gap-2 text-[9px] text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5 text-gold" />
                    {new Date(n.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                  <h3 className="mt-3 text-[17px] font-bold leading-snug text-foreground transition-colors group-hover:text-gold">
                    {n.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-muted-foreground line-clamp-3">{n.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground">
                    Read more
                    <ArrowRight className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

/* ============================== PAGE ============================== */

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <Intro />
      <Leadership />
      <Programs />
      <WhyPineHills />
      <Recognition />
      <Clinical />
      <CampusTeaser />
      <News />
      <CtaBand />
    </>
  );
}

/* ============================== CAMPAIGN LINE (CMS-driven) ============================== */

function CampaignLine() {
  const campaign = useCampaign();
  return <>{campaignStatusLine(campaign)}</>;
}
