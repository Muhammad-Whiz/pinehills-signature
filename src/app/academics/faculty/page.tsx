import type { Metadata } from "next";
import { BookOpen, GraduationCap, Microscope, Users } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { WHY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Faculty & Instruction",
  description:
    "Teaching at Pine Hills INAHS — qualified nursing instructors and allied health educators, small-group mentoring, and clinically active faculty across both faculties.",
  alternates: { canonical: "/academics/faculty" },
};

const PILLARS = [
  {
    icon: GraduationCap,
    title: "Qualified & Specialized",
    body: "Programmes are taught by qualified nursing instructors and allied health educators with postgraduate specializations in their disciplines.",
  },
  {
    icon: Microscope,
    title: "Clinically Active",
    body: "Our instructors supervise rotations at Ayub Medical Complex, DHQ and IDC — the same bedside standards they teach in class are demonstrated on the ward.",
  },
  {
    icon: Users,
    title: "Small-Group Mentorship",
    body: "Skill labs and clinical groups are kept small so every student is personally observed, corrected and mentored through each competency.",
  },
  {
    icon: BookOpen,
    title: "Assessment With Integrity",
    body: "Internal assessment follows KMU semester regulations — honest marking, transparent rubrics, and exam preparation built into every course.",
  },
];

export default function FacultyPage() {
  const facultyClaim = WHY.find((w) => w.icon === "teachers");

  return (
    <>
      <PageHero
        eyebrow="Academics · People"
        title="Taught by people who practice."
        accentWords={["practice."]}
        description="Pine Hills faculty combine academic qualification with active clinical life. This page presents our teaching philosophy; individual faculty profiles are published by the academic office and updated each session."
        image="/real-assets/nursing-college.jpg"
        breadcrumb={[{ label: "Academics", href: "/academics" }, { label: "Faculty", href: "/academics/faculty" }]}
      />

      <section className="bg-background">
        <div className="container-editorial py-20 lg:py-24">
          <SectionHead
            align="center"
            eyebrow="Teaching Philosophy"
            title="Four pillars of instruction."
            accentWords={["instruction."]}
          />
          <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <StaggerItem key={p.title} className="h-full">
                <div className="group h-full rounded-2xl border border-border bg-parchment p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:bg-background hover:shadow-[0_18px_50px_rgba(0,0,0,0.1)] dark:bg-card">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/12 text-gold transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <p.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-[16px] font-bold text-foreground">{p.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.1}>
            <div className="mx-auto mt-14 max-w-3xl rounded-[22px] border border-border bg-parchment p-8 text-center dark:bg-card">
              <p className="text-[14.5px] leading-relaxed text-muted-foreground">
                {facultyClaim?.body ?? "A team of qualified, dedicated professors and instructors provides personalized attention and mentorship to every student."}
              </p>
              <p className="mt-4 border-t border-border pt-4 font-mono-label text-[9px] text-muted-foreground">
                Named faculty profiles are verified and published by the office of the Principal · departmental profiles are available at the admissions office
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
