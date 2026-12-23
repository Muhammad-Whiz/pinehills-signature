"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WordsReveal } from "./reveal";

export function PageHero({
  eyebrow,
  title,
  accentWords = [],
  description,
  image,
  video,
  breadcrumb,
  cta,
}: {
  eyebrow: string;
  title: string;
  accentWords?: string[];
  description?: string;
  image?: string;
  video?: string;
  breadcrumb?: { label: string; href: string }[];
  cta?: { label: string; href: string };
}) {
  return (
    <section className="relative overflow-hidden bg-parchment dark:bg-card">
      <div className="container-editorial relative grid gap-10 pb-14 pt-16 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:pb-20 lg:pt-24">
        <div>
          {breadcrumb && (
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono-label text-[10px] text-muted-foreground">
              <Link href="/" className="transition-colors hover:text-gold">
                Home
              </Link>
              {breadcrumb.map((c) => (
                <span key={c.label} className="flex items-center gap-2">
                  <span className="text-gold">/</span>
                  <Link href={c.href} className="transition-colors hover:text-gold">
                    {c.label}
                  </Link>
                </span>
              ))}
            </nav>
          )}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono-label flex items-center gap-2.5 text-gold"
          >
            <span className="inline-block h-px w-8 bg-gold" />
            {eyebrow}
          </motion.p>
          <h1 className="display-hero mt-5 text-[clamp(38px,6vw,68px)] text-foreground">
            <WordsReveal text={title} accentWords={accentWords} />
          </h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-muted-foreground"
            >
              {description}
            </motion.p>
          )}
          {cta && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8"
            >
              <Link
                href={cta.href}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-[14px] font-semibold text-primary-foreground transition-all duration-300 hover:bg-gold hover:text-ink"
              >
                {cta.label}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="card-media relative aspect-[4/3] border border-border bg-muted shadow-[0_30px_80px_rgba(0,0,0,0.18)]"
        >
          {video ? (
            <video src={video} autoPlay muted loop playsInline className="h-full w-full object-cover" aria-hidden />
          ) : image ? (
            <Image src={image} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 rounded-full bg-black/45 px-4 py-2 backdrop-blur-md">
            <span className="font-mono-label text-[9px] text-white">Pine Hills INAHS · Abbottabad</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
