"use client";

import { cn } from "@/lib/utils";
import { Reveal, WordsReveal } from "./reveal";

/** Editorial section heading — mono eyebrow + display headline (Cohere cadence) */
export function SectionHead({
  eyebrow,
  title,
  accentWords = [],
  body,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  accentWords?: string[];
  body?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className
      )}
    >
      <Reveal>
        <p className={cn("font-mono-label flex items-center gap-2.5 text-gold", align === "center" && "justify-center")}>
          {align === "left" && <span className="inline-block h-px w-8 bg-gold" />}
          {eyebrow}
        </p>
      </Reveal>
      <h2 className={cn("display-tight mt-4 text-[clamp(28px,4.2vw,48px)]", dark ? "text-white" : "text-foreground")}>
        <WordsReveal text={title} accentWords={accentWords} />
      </h2>
      {body && (
        <Reveal delay={0.15}>
          <p className={cn("mt-5 text-[16px] leading-relaxed", dark ? "text-white/60" : "text-muted-foreground")}>{body}</p>
        </Reveal>
      )}
    </div>
  );
}
