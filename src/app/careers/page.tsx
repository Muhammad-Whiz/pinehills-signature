"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Building2, CheckCircle2, GraduationCap, HeartHandshake, Loader2, Send, Upload } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { CAREER_PERKS, CAREER_SUBJECTS, COLLEGE } from "@/lib/content";

const PERK_ICONS = [GraduationCap, HeartHandshake, Building2];

const careerSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  subject: z.string().min(1, "Please select a teaching subject"),
  cnic: z.string().optional(),
  address: z.string().optional(),
  experience: z.string().optional(),
});

type CareerValues = z.infer<typeof careerSchema>;

export default function CareersPage() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<CareerValues>({ resolver: zodResolver(careerSchema) });

  async function onSubmit(values: CareerValues) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, cvFileName: cvFile?.name || null }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      reset();
      setCvFile(null);
      toast({ title: "Application sent", description: "Our HR team will be in touch soon." });
    } catch {
      toast({
        title: "Could not submit application",
        description: "Please try again, or email us directly.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Teach the ones who will heal."
        accentWords={["heal."]}
        description="Join the Pine Hills faculty. We're always looking for dedicated educators and healthcare professionals committed to excellence."
        image="/real-assets/campus-1.webp"
        breadcrumb={[{ label: "Careers", href: "/careers" }]}
      />

      {/* Perks */}
      <section className="bg-background">
        <div className="container-editorial py-20 lg:py-28">
          <StaggerGroup className="grid gap-5 md:grid-cols-3">
            {CAREER_PERKS.map((perk, i) => {
              const Icon = PERK_ICONS[i % PERK_ICONS.length];
              return (
                <StaggerItem key={perk.title}>
                  <div className="group h-full rounded-[22px] border border-border bg-parchment p-8 transition-all duration-500 hover:-translate-y-1 dark:bg-card">
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold/12 text-gold">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <h3 className="display-tight mt-6 text-xl text-foreground">{perk.title}</h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">{perk.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="bg-parchment dark:bg-card">
        <div className="container-editorial grid gap-12 py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:py-28">
          <div>
            <SectionHead
              eyebrow="Current Openings"
              title="Apply now."
              accentWords={["now."]}
              body="We invite applications for teaching positions across our academic departments. Submit your details and CV — our team reviews every application personally."
            />
            <Reveal delay={0.25}>
              <div className="mt-8 space-y-3">
                <p className="font-mono-label text-[10px] text-muted-foreground">Teaching Subjects</p>
                <div className="flex flex-wrap gap-2">
                  {CAREER_SUBJECTS.map((s) => (
                    <span key={s} className="rounded-full border border-border bg-background px-4 py-2 text-[12px] font-semibold text-foreground/75">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.35}>
              <div className="mt-8 rounded-[22px] border border-border bg-background p-6">
                <p className="font-mono-label text-[10px] text-gold">HR Contact</p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                  {COLLEGE.email}
                  <br />
                  {COLLEGE.phone}
                  <br />
                  {COLLEGE.address}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            {sent ? (
              <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-[22px] border border-border bg-background p-10 text-center shadow-[0_24px_60px_rgba(0,0,0,0.08)]">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 16 }}
                >
                  <CheckCircle2 className="h-16 w-16 text-gold" />
                </motion.div>
                <h3 className="display-tight mt-6 text-2xl text-foreground">Application sent.</h3>
                <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-muted-foreground">
                  Thank you for your interest in joining Pine Hills. Our HR team will review your application and reach out.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-8 min-h-11 rounded-full border border-border px-6 text-[14px] font-semibold transition-colors hover:border-gold"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="rounded-[22px] border border-border bg-background p-7 shadow-[0_24px_60px_rgba(0,0,0,0.08)] lg:p-9"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="font-mono-label mb-2 block text-[10px] text-muted-foreground">
                      Full name
                    </label>
                    <Input id="fullName" placeholder="Your full name" {...register("fullName")} />
                    {errors.fullName && <p className="mt-1.5 text-[12px] text-destructive">{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="font-mono-label mb-2 block text-[10px] text-muted-foreground">
                      Email address
                    </label>
                    <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
                    {errors.email && <p className="mt-1.5 text-[12px] text-destructive">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="font-mono-label mb-2 block text-[10px] text-muted-foreground">
                      Phone
                    </label>
                    <Input id="phone" type="tel" placeholder="03xx-xxxxxxx" {...register("phone")} />
                    {errors.phone && <p className="mt-1.5 text-[12px] text-destructive">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="font-mono-label mb-2 block text-[10px] text-muted-foreground">Teaching subject</label>
                    <Select value={watch("subject")} onValueChange={(v) => setValue("subject", v, { shouldValidate: true })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {CAREER_SUBJECTS.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.subject && <p className="mt-1.5 text-[12px] text-destructive">{errors.subject.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="cnic" className="font-mono-label mb-2 block text-[10px] text-muted-foreground">
                      CNIC
                    </label>
                    <Input id="cnic" placeholder="XXXXX-XXXXXXX-X" {...register("cnic")} />
                  </div>
                  <div>
                    <label htmlFor="address" className="font-mono-label mb-2 block text-[10px] text-muted-foreground">
                      Address
                    </label>
                    <Input id="address" placeholder="City, area" {...register("address")} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="experience" className="font-mono-label mb-2 block text-[10px] text-muted-foreground">
                      Job experience
                    </label>
                    <Textarea id="experience" rows={4} placeholder="Please explain your job experience…" {...register("experience")} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="cv" className="font-mono-label mb-2 block text-[10px] text-muted-foreground">
                      Upload CV (optional)
                    </label>
                    <label
                      htmlFor="cv"
                      className="flex min-h-24 cursor-pointer items-center justify-center gap-3 rounded-[18px] border border-dashed border-border px-6 py-8 text-[13.5px] text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                    >
                      <Upload className="h-5 w-5" />
                      {cvFile ? cvFile.name : "Click to upload your CV (PDF, DOC)"}
                    </label>
                    <input
                      id="cv"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="sr-only"
                      onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="group mt-8 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-[15px] font-semibold text-primary-foreground transition-all duration-300 hover:bg-gold hover:text-ink disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Submit application
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
