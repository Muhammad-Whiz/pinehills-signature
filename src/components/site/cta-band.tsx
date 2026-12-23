"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "./reveal";

/** Full-width gold CTA band — the closing argument of every page */
export function CtaBand({
  title = "Apply Now for Fall 2026 Admissions",
  body = "Seats are limited — secure your future in Nursing & Allied Health Sciences.",
  primary = { label: "Apply Online", href: "/apply" },
  secondary = { label: "Talk to Admissions", href: "/contact" },
}: {
  title?: string;
  body?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="container-editorial py-20 lg:py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[28px] bg-gold px-6 py-16 text-center sm:px-12 lg:py-24 grain">
          {/* rotating badge */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border-[10px] border-void/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -bottom-14 -left-14 h-60 w-60 rounded-full border-[14px] border-void/10"
            animate={{ rotate: -360 }}
            transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
          />
          <p className="font-mono-label text-void/60">Fall 2026 · Admissions Open</p>
          <h2 className="display-hero mx-auto mt-4 max-w-3xl text-[clamp(30px,4.6vw,54px)] text-void">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] font-medium text-void/70">{body}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <Link
              href={primary.href}
              className="group inline-flex h-13 min-h-12 items-center gap-2 rounded-full bg-void px-8 text-[15px] font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
            >
              {primary.label}
              <ArrowUpRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href={secondary.href}
              className="inline-flex h-13 min-h-12 items-center gap-2 rounded-full border-2 border-void/25 px-8 text-[15px] font-semibold text-void transition-colors duration-300 hover:border-void hover:bg-void hover:text-white"
            >
              {secondary.label}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
