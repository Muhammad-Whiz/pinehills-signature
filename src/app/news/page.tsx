"use client";

import { ArrowUpRight, CalendarDays } from "lucide-react";
import Image from "next/image";
import { CtaBand } from "@/components/site/cta-band";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { SectionHead } from "@/components/site/section-head";
import { NEWS } from "@/lib/content";

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function NewsPage() {
  const [featured, ...rest] = NEWS;

  return (
    <>
      <PageHero
        eyebrow="News & Insights"
        title="Stories from the Pine Hills community."
        accentWords={["Pine", "Hills"]}
        description="Announcements, healthcare education insights, and updates from campus — written by the people who live it."
        image="/real-assets/campus-2.webp"
        breadcrumb={[{ label: "News", href: "/news" }]}
      />

      {/* Featured article */}
      <section className="bg-background">
        <div className="container-editorial py-20 lg:py-24">
          <Reveal>
            <article id={featured.slug} className="group grid scroll-mt-32 gap-8 lg:grid-cols-2 lg:items-center">
              <div className="card-media relative aspect-[16/10] border border-border shadow-[0_30px_70px_rgba(0,0,0,0.16)]">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <span className="absolute left-4 top-4 rounded-full bg-gold px-3.5 py-1.5 font-mono-label text-[9px] text-ink">
                  Featured
                </span>
              </div>
              <div>
                <p className="font-mono-label flex items-center gap-2 text-[10px] text-gold">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatDate(featured.date)} · {featured.category}
                </p>
                <h2 className="display-tight mt-4 text-[clamp(26px,3.6vw,42px)] text-foreground">{featured.title}</h2>
                <p className="mt-4 text-[15.5px] leading-relaxed text-muted-foreground">{featured.excerpt}</p>
                <a
                  href={featured.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-gold hover:text-ink"
                >
                  Continue reading
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* Article list — Cohere rule-separated rows */}
      <section className="bg-parchment dark:bg-card">
        <div className="container-editorial py-20 lg:py-24">
          <SectionHead eyebrow="More Stories" title="Fresh from the campus." accentWords={["campus."]} />
          <div className="mt-12 divide-y divide-border overflow-hidden rounded-[22px] border border-border bg-background">
            {rest.map((n, i) => (
              <Reveal key={n.slug} delay={i * 0.06}>
                <article id={n.slug} className="group grid scroll-mt-32 items-center gap-6 p-5 transition-colors hover:bg-parchment/60 sm:grid-cols-[200px_1fr_auto] dark:hover:bg-card/60 lg:p-6">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl sm:aspect-square">
                    <Image
                      src={n.image}
                      alt={n.title}
                      fill
                      sizes="200px"
                      className="object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono-label flex flex-wrap items-center gap-2 text-[9.5px] text-muted-foreground">
                      <span className="text-gold">{n.category}</span>
                      <span>·</span>
                      <CalendarDays className="h-3 w-3" />
                      {formatDate(n.date)}
                    </p>
                    <h3 className="mt-2.5 text-[18px] font-bold leading-snug text-foreground transition-colors group-hover:text-gold lg:text-[21px]">
                      {n.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-muted-foreground">{n.excerpt}</p>
                  </div>
                  <a
                    href={n.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Read ${n.title}`}
                    className="grid h-11 w-11 shrink-0 place-items-center justify-self-start rounded-full border border-border transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-ink sm:justify-self-end"
                  >
                    <ArrowUpRight className="h-4.5 w-4.5" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <p className="mt-8 text-center text-[13px] text-muted-foreground">
              Full articles are published on{" "}
              <a
                href="https://pinehills.edu.pk"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-foreground underline decoration-gold underline-offset-4"
              >
                the official Pine Hills website
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* Announcements strip */}
      <section className="bg-background">
        <div className="container-editorial py-16 lg:py-20">
          <StaggerGroup className="grid gap-4 sm:grid-cols-3">
            {[
              { k: "Fall 2026", v: "Admissions open — apply before seats fill" },
              { k: "Merit Lists", v: "Displayed on notice board & website" },
              { k: "Classes Begin", v: "September for Fall intake" },
            ].map((a) => (
              <StaggerItem key={a.k}>
                <div className="rounded-2xl border border-border bg-parchment p-6 dark:bg-card">
                  <p className="font-mono-label text-[10px] text-gold">{a.k}</p>
                  <p className="mt-2.5 text-[15px] font-bold text-foreground">{a.v}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
