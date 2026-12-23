"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Facebook, GraduationCap, Instagram, Linkedin, Menu, Moon, Phone, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, COLLEGE } from "@/lib/content";
import { campaignStatusLine, useCampaign } from "./campaign-context";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle light and dark theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        "relative grid h-10 w-10 place-items-center rounded-full border border-border bg-background/60 text-foreground transition-all duration-300 hover:border-gold hover:text-gold",
        className
      )}
    >
      <motion.span
        key={resolvedTheme ?? "initial"}
        initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="block"
      >
        <Sun className="hidden h-[18px] w-[18px] dark:block" />
        <Moon className="block h-[18px] w-[18px] dark:hidden" />
      </motion.span>
    </button>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const campaign = useCampaign();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]));

  return (
    <header className="sticky top-0 z-[80]">
      {/* Announcement bar — Cohere style */}
      <AnimatePresence initial={false}>
        {bannerOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-void text-white dark:bg-gold dark:text-void"
          >
            <div className="container-editorial flex h-9 items-center justify-center gap-3 text-center">
              <p className="truncate font-mono-label text-[10px] sm:text-[11px]">
                <span
                  className={cn(
                    "mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle animate-pulse-ring",
                    campaign?.status === "OPEN" ? "bg-gold dark:bg-ink" : "bg-white/50 dark:bg-ink/50"
                  )}
                />
                {campaign?.announcementLine ?? campaignStatusLine(campaign)}
              </p>
              {campaign?.status !== "CLOSED" && (
                <Link
                  href={campaign?.ctaHref ?? "/apply"}
                  className="hidden font-mono-label text-[10px] underline decoration-gold underline-offset-4 transition-colors hover:text-gold sm:inline-block dark:hover:text-ink/70"
                >
                  {campaign?.ctaLabel ?? "Apply now"}
                </Link>
              )}
              <button
                type="button"
                aria-label="Dismiss announcement"
                onClick={() => setBannerOpen(false)}
                className="absolute right-4 text-white/60 transition-colors hover:text-white dark:text-ink/60 dark:hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nav */}
      <div
        className={cn(
          "border-b transition-all duration-500",
          scrolled
            ? "border-border bg-background/80 shadow-[0_1px_24px_rgba(0,0,0,0.06)] backdrop-blur-xl dark:shadow-[0_1px_24px_rgba(0,0,0,0.5)]"
            : "border-transparent bg-background"
        )}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="container-editorial">
          <div className={cn("flex items-center justify-between gap-4 transition-all duration-500", scrolled ? "h-16" : "h-[76px]")}>
            <Logo />

            {/* Desktop nav */}
            <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
              {NAV.map((item) => (
                <div key={item.label} className="relative" onMouseEnter={() => setOpenMenu(item.children ? item.label : null)}>
                  <Link
                    href={item.href}
                    data-active={isActive(item.href) && !item.children}
                    className={cn(
                      "link-sweep flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors xl:px-3.5 xl:text-[13.5px]",
                      isActive(item.href) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown
                        className={cn("h-3.5 w-3.5 transition-transform duration-300", openMenu === item.label && "rotate-180")}
                      />
                    )}
                  </Link>
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2.5">
              <a
                href={`tel:${COLLEGE.phoneHref}`}
                className="hidden h-10 items-center gap-2 rounded-full border border-border px-4 text-[13px] font-medium text-muted-foreground transition-all hover:border-gold hover:text-foreground xl:flex"
              >
                <Phone className="h-3.5 w-3.5 text-gold" />
                {COLLEGE.phone}
              </a>
              <ThemeToggle />
              <Link
                href="/portal"
                className="hidden h-10 items-center gap-1.5 rounded-full border border-border px-4 text-[13px] font-semibold text-foreground transition-all duration-300 hover:border-gold hover:text-gold md:flex"
              >
                <GraduationCap className="h-4 w-4 text-gold" />
                Student Portal
              </Link>
              <Link
                href={campaign?.ctaHref ?? "/apply"}
                className="group hidden h-10 items-center gap-1.5 rounded-full bg-primary px-5 text-[13.5px] font-semibold text-primary-foreground transition-all duration-300 hover:bg-gold hover:text-ink sm:flex"
              >
                {campaign?.ctaLabel ?? "Apply Online"}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <button
                type="button"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:border-gold lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Dropdown panels — Uber editorial style */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 hidden lg:block"
            >
              <div className="container-editorial">
                <div className="mt-1 max-w-xl overflow-hidden rounded-2xl border border-border bg-background/95 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.14)] backdrop-blur-2xl dark:shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                  {NAV.find((n) => n.label === openMenu)?.children?.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href}
                      className="group flex items-center justify-between gap-6 rounded-xl px-4 py-3.5 transition-colors hover:bg-muted"
                    >
                      <span>
                        <span className="block text-[15px] font-semibold text-foreground">{child.label}</span>
                        <span className="mt-0.5 block text-[12.5px] text-muted-foreground">{child.desc}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile drawer — Apple full-screen */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex flex-col bg-background lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="container-editorial flex h-[76px] items-center justify-between border-b border-border">
              <Logo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:border-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-editorial flex-1 overflow-y-auto py-6">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
                className="flex flex-col"
              >
                {NAV.map((item) => (
                  <motion.li
                    key={item.label}
                    variants={{
                      hidden: { opacity: 0, x: -18 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                    }}
                    className="border-b border-border/70"
                  >
                    <Link
                      href={item.href}
                      className="flex items-baseline justify-between py-3.5 font-display text-[26px] font-bold tracking-tight text-foreground"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                      <span className="font-mono-label text-[10px] text-gold">0{NAV.indexOf(item) + 1}</span>
                    </Link>
                    {item.children && (
                      <div className="flex flex-wrap gap-2 pb-4">
                        {item.children.map((c) => (
                          <Link
                            key={c.label}
                            href={c.href}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-full border border-border px-3.5 py-1.5 text-[12.5px] text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.li>
                ))}
              </motion.ul>
            </nav>
            <div className="container-editorial flex items-center gap-3 border-t border-border py-5">
              <Link
                href="/portal"
                onClick={() => setMobileOpen(false)}
                className="flex h-12 items-center gap-2 rounded-full border border-border px-6 font-semibold text-foreground"
              >
                <GraduationCap className="h-4.5 w-4.5 text-gold" /> Student Portal
              </Link>
              <Link
                href={campaign?.ctaHref ?? "/apply"}
                onClick={() => setMobileOpen(false)}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gold font-semibold text-ink"
              >
                {campaign?.ctaLabel ?? "Apply Online"} <ArrowUpRight className="h-4 w-4" />
              </Link>
              <ThemeToggle />
              <a
                href={`tel:${COLLEGE.phoneHref}`}
                aria-label="Call us"
                className="grid h-12 w-12 place-items-center rounded-full border border-border"
              >
                <Phone className="h-4.5 w-4.5" />
              </a>
            </div>
            <div className="container-editorial flex items-center gap-5 pb-8">
              <a href={COLLEGE.socials.facebook} aria-label="Facebook" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-gold">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={COLLEGE.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-gold">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href={COLLEGE.socials.instagram} aria-label="Instagram" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-gold">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
