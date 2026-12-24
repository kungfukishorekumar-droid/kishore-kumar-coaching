import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { Poster, StandingArt } from "@/components/ui/art";
import { PROGRAM_FORM } from "@/lib/art";
import { cn } from "@/lib/utils";
import type { Program } from "@/lib/site";

/**
 * Program card for /programs/ and "More programs" — the same look as the
 * homepage's program cards (tilt, glow, light-sweep border on the featured
 * one), minus the homepage's booking buttons: here the card is the link.
 *
 * `full` shows the description and first three features (the index);
 * `compact` shows only the focus line (the related row).
 */
export function ProgramCard({
  program: p,
  variant = "full",
  headingLevel = "h2",
  priority,
}: {
  program: Program;
  variant?: "full" | "compact";
  headingLevel?: "h2" | "h3";
  /** The first card peeks onto a phone's first screen. */
  priority?: boolean;
}) {
  const Heading = headingLevel;
  const full = variant === "full";
  const form = PROGRAM_FORM[p.slug] ?? "focus";
  return (
    <TiltCard className="group h-full" max={9} radiusClassName="rounded-3xl">
      <Link
        href={`/programs/${p.slug}/`}
        className={cn(
          "glow-card relative flex h-full flex-col overflow-hidden rounded-3xl transition-colors",
          "p-6 pt-0",
          p.featured ? "glass-gold ring-1 ring-gold-400/40" : "glass hover:border-gold-400/25"
        )}
      >
        {p.featured && (
          <span aria-hidden="true" className="beam-ring" />
        )}
        <Poster bare form={form} className={cn("-mx-6", full ? "h-56" : "h-44")} />
        <div className="relative -mt-4 flex items-start justify-between gap-3">
          <span className="inline-flex w-fit rounded-full border border-gold-400/50 bg-ink px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide text-gold-200">
            {p.badge}
          </span>
          {p.featured && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold-gradient px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
              <Sparkles className="size-3" aria-hidden="true" />
              Popular
            </span>
          )}
        </div>
        <Heading className={cn("relative mt-4 font-display uppercase leading-none", full ? "text-[1.75rem]" : "text-2xl")}>{p.name}</Heading>
        {full ? (
          <>
            <p className="relative mt-1 text-xs uppercase tracking-wide text-foreground/60">{p.forWho}</p>
            <p className="relative mt-3 text-sm leading-relaxed text-foreground/65">{p.description}</p>
            <ul className="relative mt-4 grow space-y-2">
              {p.features.slice(0, 3).map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300">
                    <Check className="size-3" />
                  </span>
                  <span className="text-foreground/80">{f}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="relative mt-2 grow text-sm text-foreground/60">{p.focus}</p>
        )}
        <span className="relative mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold-200">
          {full ? "See the program" : "Learn more"}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </Link>
      <StandingArt form={form} className={full ? "h-56" : "h-44"} priority={priority} />
    </TiltCard>
  );
}
