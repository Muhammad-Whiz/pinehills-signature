"use client";

import { ArrowRight, ArrowUpRight, Facebook, Instagram, Linkedin, Loader2, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { COLLEGE, DEPARTMENTS, NAV } from "@/lib/content";
import { Logo } from "./logo";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      toast({ title: "Please enter a valid email", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setEmail("");
      toast({ title: "You're on the list", description: "Admission alerts & campus news are on their way." });
    } catch {
      toast({ title: "Something went wrong", description: "Please try again in a moment.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <footer className="relative mt-auto overflow-hidden bg-pine text-white grain">
      {/* Newsletter — Cohere style block */}
      <div className="border-b border-white/10">
        <div className="container-editorial grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div>
            <p className="font-mono-label text-gold">Admissions move fast</p>
            <h2 className="display-tight mt-3 text-3xl sm:text-4xl lg:text-[44px]">
              Get admission alerts & <span className="text-gold">campus news.</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/60">
              Intake openings, merit lists, scholarship updates — straight to your inbox. No spam, ever.
            </p>
          </div>
          <form onSubmit={subscribe} className="lg:justify-self-end w-full max-w-lg">
            <div className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 p-2 backdrop-blur transition-colors focus-within:border-gold">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 flex-1 bg-transparent px-4 text-[15px] text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Subscribe"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold text-ink transition-transform duration-300 hover:scale-105 disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4.5 w-4.5 animate-spin" /> : <ArrowRight className="h-4.5 w-4.5" />}
              </button>
            </div>
            <p className="mt-3 pl-4 text-[11px] text-white/40">By subscribing you agree to receive updates from Pine Hills INAHS.</p>
          </form>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-editorial grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="[&_span]:!text-white">
            <Logo dark />
          </div>
          <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-white/55">
            A premier KMU-affiliated institution dedicated to excellence in nursing and allied health education — bridging
            theory and practice since {COLLEGE.founded}.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: Facebook, href: COLLEGE.socials.facebook, label: "Facebook" },
              { icon: Linkedin, href: COLLEGE.socials.linkedin, label: "LinkedIn" },
              { icon: Instagram, href: COLLEGE.socials.instagram, label: "Instagram" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-gold hover:bg-gold hover:text-ink"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-mono-label text-white/40">Explore</h3>
          <ul className="mt-5 space-y-3">
            {NAV.filter((n) => !n.children).map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="link-sweep text-[14px] text-white/70 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/apply" className="link-sweep text-[14px] text-white/70 transition-colors hover:text-white">
                Apply Online
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Departments">
          <h3 className="font-mono-label text-white/40">Programs</h3>
          <ul className="mt-5 space-y-3">
            {DEPARTMENTS.map((d) => (
              <li key={d.slug}>
                <Link href={`/academics/${d.slug}`} className="link-sweep text-[14px] text-white/70 transition-colors hover:text-white">
                  {d.name}
                </Link>
              </li>
            ))}
            {DEPARTMENTS[0].programs.slice(0, 2).map((p) => (
              <li key={p.slug}>
                <Link href={`/academics/nursing#${p.slug}`} className="link-sweep text-[13px] text-white/45 transition-colors hover:text-white">
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/admissions/fee-structure" className="link-sweep text-[14px] text-white/70 transition-colors hover:text-white">
                Fee Structure
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="font-mono-label text-white/40">Contact</h3>
          <ul className="mt-5 space-y-4 text-[14px] text-white/70">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <a href={`tel:${COLLEGE.phoneHref}`} className="hover:text-white">{COLLEGE.phone}</a>
                <br />
                <a href={`tel:${COLLEGE.phoneHref}`} className="hover:text-white">{COLLEGE.phoneIntl}</a>
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`mailto:${COLLEGE.email}`} className="break-all hover:text-white">
                {COLLEGE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{COLLEGE.address}</span>
            </li>
          </ul>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="font-mono-label text-[9px] text-white/40">Working hours</p>
            <p className="mt-1.5 text-[13px] text-white/70">{COLLEGE.hours}</p>
          </div>
        </div>
      </div>

      {/* Giant wordmark — signature */}
      <div className="relative select-none overflow-hidden" aria-hidden>
        <div className="container-editorial">
          <div className="display-tight -mb-[0.16em] whitespace-nowrap text-center text-[18vw] leading-none text-white/[0.06]">
            PINE HILLS
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-editorial flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-[12px] text-white/40">
            © {new Date().getFullYear()} {COLLEGE.short} · All Rights Reserved
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-[12px] text-white/40">
              <Image src="/real-assets/kmu-logo.png" alt="KMU" width={20} height={20} className="rounded-full opacity-70" />
              Affiliated with Khyber Medical University
            </span>
            <Link href="/" className="flex items-center gap-1 text-[12px] text-white/40 transition-colors hover:text-gold">
              Back to top <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
