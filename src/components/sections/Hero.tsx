import { ArrowRight, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CoachStage } from "@/components/ui/coach-stage";
import { LeadCta } from "@/components/shared/lead-gate";
import { HERO, METHOD, SITE } from "@/lib/site";

const trustLine = [
  "National Wushu Medalist",
  "Sports Psychologist",
  "Martial Artist",
  "Wushu Coach & State Judge",
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * First screen as a fight poster. Back to front: the giant word, the gold
 * gyroscope, Kishore, the band of words circling them, the headline split to
 * either side. All CSS and images — no WebGL before the hero has painted.
 */
export function Hero() {
  return (
    <section id="top" className="hero">
      <div aria-hidden className="hero-light" />
      <div aria-hidden className="hero-word" data-w="WARRIOR" />

      <div className="hero-stage-wrap anim-scale anim-solid" style={delay(60)}>
        <CoachStage words={METHOD.map((step) => step.tag)} />
      </div>

      <div className="container relative z-[3] flex grow flex-col pb-10 lg:pb-12">
        <h1 className="hero-title anim-rise anim-solid" style={delay(120)}>
          {/* SEO H1 keyword line (single H1 on the page) */}
          <span className="hero-kicker">Sports Psychology &amp; Martial Arts Coach in Chennai</span>{" "}
          <span className="text-balance">{HERO.headlineTop}</span>{" "}
          <span className="hero-r text-balance">{HERO.headlineBottom}</span>
        </h1>

        <div className="hero-foot mt-6">
          <div className="text-center lg:text-left">
            <p
              className="anim-rise mx-auto max-w-[46ch] text-pretty leading-relaxed text-foreground/80 lg:mx-0"
              style={delay(200)}
            >
              {HERO.sub}
            </p>
            <p
              className="anim-rise mt-4 text-xs font-medium uppercase leading-relaxed tracking-wide text-foreground/60"
              style={delay(400)}
            >
              {trustLine.join(" · ")}
            </p>
          </div>

          {/* One gold action, one quiet alternative, one text link. */}
          <div
            className="anim-rise mt-6 flex flex-col items-stretch gap-3 lg:mt-0 lg:items-end"
            style={delay(280)}
          >
            <LeadCta
              size="lg"
              intent="I'd like to book a free athlete mindset call."
              campaign="hero-book-call"
            >
              Book Free Athlete Mindset Call
              <ArrowRight className="size-4" />
            </LeadCta>
            <Button asChild size="lg" variant="outline">
              <a href={SITE.customGpt} target="_blank" rel="noreferrer">
                <Bot className="size-4" />
                Try Athlete Mindset GPT
              </a>
            </Button>
            <Button asChild variant="ghost">
              <a href="#programs">Explore programs</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
