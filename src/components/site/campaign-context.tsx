"use client";

/**
 * Campaign context — one fetch, shared site-wide.
 * Announcement bar, hero, admissions strip and CTA bands all read the
 * CMS-controlled admission campaign from here (spec §03 — no hardcoded intakes).
 */
import { createContext, useContext, useEffect, useState } from "react";

export type Campaign = {
  id: string;
  label: string;
  intakeName: string;
  year: number;
  status: "UPCOMING" | "OPEN" | "CLOSED";
  opensAt: string | null;
  deadline: string | null;
  classesStart: string | null;
  announcementLine: string;
  ctaLabel: string;
  ctaHref: string;
  programsNote: string | null;
  daysLeft: number | null;
} | null;

const CampaignContext = createContext<Campaign>(null);

export function CampaignProvider({ children }: { children: React.ReactNode }) {
  const [campaign, setCampaign] = useState<Campaign>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/campaign")
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setCampaign(data.campaign ?? null);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return <CampaignContext.Provider value={campaign}>{children}</CampaignContext.Provider>;
}

export function useCampaign(): Campaign {
  return useContext(CampaignContext);
}

/** Human sentence for current status, e.g. "Applications open · deadline August 31" */
export function campaignStatusLine(c: Campaign): string {
  if (!c) return "Admissions — contact the admissions office";
  if (c.status === "OPEN") {
    if (c.deadline) {
      const d = new Date(c.deadline);
      const dateStr = d.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
      return c.daysLeft !== null && c.daysLeft <= 14 && c.daysLeft >= 0
        ? `${c.label} · closing in ${c.daysLeft} day${c.daysLeft === 1 ? "" : "s"}`
        : `${c.label} · apply before ${dateStr}`;
    }
    return `${c.label} · applications open`;
  }
  if (c.status === "UPCOMING" && c.opensAt) {
    const d = new Date(c.opensAt);
    return `${c.label} · opens ${d.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}`;
  }
  return `${c.label} · applications closed — next intake to be announced`;
}
