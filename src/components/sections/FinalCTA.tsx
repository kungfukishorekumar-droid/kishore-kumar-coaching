import { ArrowRight, MessageCircle, Bot, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowRing } from "@/components/ui/floating-shapes";
import { Reveal } from "@/components/ui/reveal";
import { FormObject } from "@/components/three/forms-stage";
import { EmberField } from "@/components/three/scenes";
import { LeadCta } from "@/components/shared/lead-gate";
import { SITE } from "@/lib/site";

export function FinalCTA() {
  return (
    <section className="relative py-24">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-gold-400/20 p-10 text-center sm:p-16">
          <div className="absolute inset-0 bg-gradient-to-br from-navy-800/70 via-ink to-ink" />
          <GlowRing className="left-1/2 top-1/2 size-[520px] max-w-[120%] -translate-x-1/2 -translate-y-1/2" />
          <div className="pointer-events-none absolute left-1/2 top-0 size-96 -translate-x-1/2 rounded-full bg-gold-400/20 blur-3xl" />
          {/* Embers rising through the closing panel — the page's last beat.
              Far below the fold, so by the time anyone gets here three.js is
              usually cached from the Five Forms stage above. */}
          <EmberField className="pointer-events-none absolute inset-0" />
          {/* The jian from the Method section returns: the last image of the story */}
          <FormObject
            form="forge"
            tilt={-1.02}
            distance={4.3}
            className="pointer-events-none absolute inset-x-0 top-0 h-56 sm:h-72"
          />

          <Reveal variant="rise" className="relative mx-auto max-w-3xl pt-36 sm:pt-48">
            <div className="font-display text-3xl text-gradient-gold sm:text-4xl">
              心技体
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.02] tracking-tight sm:text-6xl">
              Your body trains for performance.
              <br />
              <span className="text-gradient-gold drop-shadow-[0_1px_14px_rgba(207,156,58,0.16)]">
                Now train your mind for victory.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-foreground/70">
              Build focus, discipline and confidence with a coach who has
              competed, studied and coached the mental game. Take the first step
              today.
            </p>

            <div className="mt-9 flex flex-col flex-wrap items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              {/* The one action the whole page builds toward — the only button
                  on the site that gets the pulsing halo. */}
              <LeadCta
                size="lg"
                className="btn-halo"
                intent="I'd like to book a free call."
                campaign="final-cta-book-call"
              >
                Book Free Call
                <ArrowRight className="size-4" />
              </LeadCta>
              <LeadCta
                size="lg"
                variant="outline"
                intent="I'd like to talk about coaching."
                campaign="final-cta-message"
                title="Message Coach Kishore"
              >
                <MessageCircle className="size-4" />
                Message on WhatsApp
              </LeadCta>
              <Button asChild size="lg" variant="electric">
                <a href={SITE.customGpt} target="_blank" rel="noreferrer">
                  <Bot className="size-4" />
                  Start with Custom GPT
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <a href="#institutions">
                  <Building2 className="size-4" />
                  Invite for Workshop
                </a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
