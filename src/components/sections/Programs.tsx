import Link from "next/link";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { RailMeta, RailScope } from "@/components/ui/rail";
import { TiltCard } from "@/components/ui/tilt-card";
import { Poster, StandingArt } from "@/components/ui/art";
import { PROGRAM_FORM } from "@/lib/art";
import { Button } from "@/components/ui/button";
import { LeadCta } from "@/components/shared/lead-gate";
import { PROGRAMS, type Program } from "@/lib/site";
import { cn } from "@/lib/utils";

function ProgramCTA({ program }: { program: Program }) {
  const variant = program.featured ? "primary" : "outline";
  if (program.cta.type === "wa") {
    return (
      <LeadCta
        variant={variant}
        size="lg"
        className="relative w-full"
        // The programme's own WhatsApp line, so the chat still opens on the
        // right subject — and `campaign` records which programme sold it.
        intent={program.cta.message.replace(/^Hi Kishore,\s*/i, "")}
        campaign={`program-${program.slug}`}
        title={program.name}
      >
        {program.cta.label}
        <ArrowRight className="size-4" />
      </LeadCta>
    );
  }
  // A real in-page link rather than an onClick scroll: it works before the
  // page hydrates, and the section's scroll-margin keeps it clear of the navbar.
  return (
    <Button asChild variant={variant} size="lg" className="relative w-full">
      <a href={`#${program.cta.target}`}>
        {program.cta.label}
        <ArrowRight className="size-4" />
      </a>
    </Button>
  );
}

export function Programs() {
  return (
    <section id="programs" className="relative py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px hairline-gold" />
      <div className="container">
        <Reveal className="mb-10 grid items-end gap-4 lg:grid-cols-[1.2fr_1fr]">
          <h2 className="slab-title">
            Choose your <span className="text-gradient-gold">path</span>
          </h2>
          <p className="max-w-[48ch] text-lg text-foreground/75 lg:justify-self-end">
            From a single workshop to a full transformation — for individuals,
            teams and institutions.
          </p>
        </Reveal>

        <RailScope>
        <RevealGroup className="rail rail--turn grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p) => (
            <Reveal key={p.name} className="h-full">
              <TiltCard className="group h-full" max={9}>
                <div
                  className={cn(
                    "glow-card relative flex h-full flex-col overflow-hidden rounded-3xl p-6 pt-0",
                    p.featured
                      ? "glass-gold shadow-glow ring-1 ring-gold-400/40 shine-border"
                      : "glass"
                  )}
                >
                  {p.featured && (
                    <>
                      <span aria-hidden="true" className="beam-ring" />
                      <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full bg-gold-gradient px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
                        <Sparkles className="size-3" />
                        Popular
                      </span>
                    </>
                  )}

                  <Poster bare form={PROGRAM_FORM[p.slug] ?? "focus"} className="-mx-6 h-56" />

                  <div className="relative">
                    <span className="relative -mt-4 flex w-fit rounded-full border border-gold-400/50 bg-ink px-3 py-1 font-display text-xs font-semibold uppercase tracking-wide text-gold-200">
                      {p.badge}
                    </span>
                    <h3 className="mt-4 font-display text-[1.75rem] uppercase leading-none text-foreground">
                      {p.name}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-wide text-foreground/60">
                      {p.forWho}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-gold-100/90">
                      <span className="text-foreground/55">Focus: </span>
                      {p.focus}
                    </p>
                  </div>

                  <ul className="relative mt-5 grow space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300">
                          <Check className="size-3" />
                        </span>
                        <span className="text-foreground/80">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-7 space-y-1">
                    <ProgramCTA program={p} />
                    <Link
                      href={`/programs/${p.slug}/`}
                      className="flex min-h-11 items-center justify-center gap-1.5 text-xs font-semibold text-foreground/55 transition-colors hover:text-gold-200"
                    >
                      View program details
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
                <StandingArt form={PROGRAM_FORM[p.slug] ?? "focus"} className="h-56" />
              </TiltCard>
            </Reveal>
          ))}
        </RevealGroup>
        <RailMeta label="Swipe programs" />
        </RailScope>
      </div>
    </section>
  );
}
