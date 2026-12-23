import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { LeadCta } from "@/components/shared/lead-gate";
import { FormsStage } from "@/components/three/forms-stage";
import { METHOD, METHOD_KANJI } from "@/lib/site";

const pillars = METHOD.map((m) => ({
  tag: m.tag,
  kanji: METHOD_KANJI[m.tag],
  id: `pillar-${m.tag.toLowerCase()}`,
}));

/**
 * The Warrior Mind Method — the site's signature section.
 *
 * Five panels of ordinary text scroll over a stage that stays in place, where
 * each pillar is a sculpted object acting itself out (src/components/three/
 * forms.ts). Server-rendered: every word here is in the HTML, and without
 * WebGL the panels still read as five full-screen statements.
 *
 * No overflow-hidden on this section or its ancestors — it would stop the
 * stage from sticking.
 */
export function WarriorMindMethod() {
  return (
    <section id="method" className="relative pt-24">
      <div className="container relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">
            <span aria-hidden="true" className="h-px w-6 bg-gold-400" />
            The Framework
          </span>
          <h2 className="mt-4 font-display text-5xl font-bold uppercase leading-[0.95] sm:text-7xl">
            The <span className="text-gradient-gold">Warrior Mind</span> Method™
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-foreground/70">
            Five disciplines that turn a talented athlete into an unshakable
            competitor. Focus · Fire · Flow · Forge · Fight.
          </p>
        </Reveal>
      </div>

      <div className="forms">
        <FormsStage pillars={pillars} />
        <div className="forms-panels">
          {METHOD.map((step, i) => (
            <article key={step.tag} id={pillars[i].id} className="forms-panel">
              <div className="container">
                <div className="forms-copy">
                  <p className="forms-count tabular">
                    {i + 1}
                    <span> / {METHOD.length}</span>
                  </p>
                  <h3 className="font-display uppercase">{step.tag}</h3>
                  <p className="forms-desc">{step.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="container relative pb-24 pt-6">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-3xl glass-gold p-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <h3 className="font-display text-3xl font-bold uppercase">Built for your sport</h3>
            <p className="mt-2 max-w-md text-foreground/70">
              The same method, tailored to combat athletes, team players,
              individual performers and young students.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
            <LeadCta
              size="lg"
              intent="I'd like to book a free athlete mindset call."
              campaign="method-book-call"
            >
              Book Free Call
              <ArrowRight className="size-4" />
            </LeadCta>
            <Button asChild variant="ghost">
              <a href="#programs">See the programs</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
