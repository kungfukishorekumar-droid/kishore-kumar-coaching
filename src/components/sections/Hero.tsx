import {
  ArrowRight,
  Bot,
  ChevronDown,
  Medal,
  Brain,
  Flame,
  ShieldCheck,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingShapes, GlowRing } from "@/components/ui/floating-shapes";
import { AuthorityBadge } from "@/components/ui/authority-badge";
import { TiltCard } from "@/components/ui/tilt-card";
import { WordRing } from "@/components/ui/word-ring";
import { LeadCta } from "@/components/shared/lead-gate";
import { HERO, METHOD, SITE } from "@/lib/site";
import { PORTRAIT } from "@/lib/portrait";

/** Credentials: a swipe row on phones, the trust line on computers. */
const authorityBadges = [
  { title: "National Wushu Medalist", icon: Medal, tint: "gold" },
  { title: "Sports Psychologist", icon: Brain, tint: "electric" },
  { title: "Martial Artist", icon: Flame, tint: "gold" },
  { title: "Wushu Coach & State Judge", icon: ShieldCheck, tint: "electric" },
  { title: "Athlete Mindset Coach", icon: Target, tint: "gold" },
] as const;

const trustLine = [
  "National Wushu Medalist",
  "Sports Psychologist",
  "Martial Artist",
  "Wushu Coach & State Judge",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden pb-16 pt-24 md:pb-20 md:pt-32"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="pointer-events-none absolute inset-0 spotlight opacity-70" />
      <FloatingShapes
        shapes={[
          { className: "left-[6%] top-[18%]", size: 220, tint: "gold", duration: 9 },
          { className: "right-[10%] top-[10%]", size: 180, tint: "electric", duration: 11, delay: 1 },
          { className: "left-[40%] bottom-[6%]", size: 160, tint: "gold", duration: 12, delay: 0.5 },
        ]}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)",
        }}
      />
      {/* 3D perspective floor running toward the viewer — CSS only, so it
          costs the LCP nothing (see .floor-3d in globals.css). */}
      <div aria-hidden className="floor-3d pointer-events-none absolute inset-x-0 bottom-0 h-[42%] opacity-60">
        <div className="floor-3d__plane" />
      </div>

      <div className="container relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* IMAGE — seen first (top on mobile, right on desktop) */}
        <div
          className="anim-scale anim-solid relative order-1 mx-auto w-[82%] max-w-sm sm:max-w-md lg:order-2 lg:w-[88%] lg:max-w-none"
          style={{ "--d": "60ms" } as React.CSSProperties}
        >
          <GlowRing className="left-1/2 top-1/2 size-[118%] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute left-1/2 top-1/2 -z-10 h-[110%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-400/10 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 -z-10 size-48 rounded-full bg-electric-500/15 blur-3xl" />

          {/* The portrait and the ring share one 3D space, so the band's near
              side passes in front of him and its far side goes behind — and
              with a mouse the two turn together. */}
          <TiltCard max={7} lift={0} glare={false} perspective={1300} className="[container-type:inline-size]">
            <div className="shine-border relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-50 shadow-glow-lg">
              {/* Mobile LCP element. fetchPriority high tells the browser to
                  pull this ahead of the fonts and decorative assets; width/height
                  reserve the box so it never shifts layout (CLS). */}
              <img
                src={PORTRAIT.src}
                srcSet={PORTRAIT.srcSet}
                sizes={PORTRAIT.sizes}
                alt="Kishore Kumar — Sports Psychology & Martial Arts Coach, Chennai"
                className="aspect-[4/4.6] w-full object-cover object-top sm:aspect-[4/5] lg:aspect-[5/6]"
                width={800}
                height={1000}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
              {/* Taller fade on phones: the headline below rises over it */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/60 to-transparent lg:h-1/3 lg:via-transparent" />
            </div>
            <WordRing words={METHOD.map((step) => step.tag)} className="hero-ring" />
          </TiltCard>
        </div>

        {/* CONTENT — after the image (below on mobile, left on desktop).
            On phones it rises over the portrait's faded lower half, like a
            poster: the headline lands on the first screen instead of a full
            screen down, and the photo and the promise read as one picture. */}
        <div className="relative z-10 order-2 -mt-24 min-w-0 text-center sm:-mt-24 lg:order-1 lg:mt-0 lg:text-left">

          <h1
            className="anim-rise anim-solid text-balance font-display text-fluid-3xl font-extrabold uppercase tracking-[-0.03em]"
            style={{ "--d": "120ms" } as React.CSSProperties}
          >
            {/* SEO H1 keyword line (single H1 on the page) */}
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.22em] text-gold-300 [text-shadow:none] sm:text-sm">
              Sports Psychology &amp; Martial Arts Coach in Chennai
            </span>
            {HERO.headlineTop}
            <br />
            <span className="text-gradient-gold-sheen drop-shadow-[0_1px_12px_rgba(207,156,58,0.14)]">
              {HERO.headlineBottom}
            </span>
          </h1>

          <p
            className="anim-rise mx-auto mt-6 max-w-[58ch] text-pretty text-base leading-relaxed text-foreground/70 sm:text-lg lg:mx-0"
            style={{ "--d": "200ms" } as React.CSSProperties}
          >
            {HERO.sub}
          </p>

          {/* One gold action, one quiet alternative, one text link. WhatsApp is
              already one tap away in the navbar and the floating bar. */}
          <div
            className="anim-rise mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start"
            style={{ "--d": "280ms" } as React.CSSProperties}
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

          {/* Authority badges — mobile swipe row (desktop uses the
              trust line below). After the buttons, so the
              first screen is the promise and the action. */}
          <div className="scroll-row -mx-6 mt-8 flex min-w-0 snap-x gap-2.5 overflow-x-auto scroll-px-6 px-6 pb-2 lg:hidden">
            {authorityBadges.map((b, i) => (
              <AuthorityBadge
                key={b.title}
                title={b.title}
                icon={b.icon}
                tint={b.tint}
                delay={0.4 + i * 0.08}
                float={false}
                className="shrink-0 snap-start"
              />
            ))}
          </div>

          {/* Trust line — desktop; phones get the badge row above */}
          <div
            className="anim-rise mt-8 hidden flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs font-medium uppercase tracking-wide text-foreground/55 lg:flex lg:justify-start"
            style={{ "--d": "400ms" } as React.CSSProperties}
          >
            {trustLine.map((t, i) => (
              <span key={t} className="flex items-center gap-2.5">
                {/* Trailing, so a wrapped line never starts with a separator */}
                {t}
                {i < trustLine.length - 1 && <span className="text-gold-400/40">|</span>}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#problems"
        className="fade-in-late absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-foreground/40 transition-colors hover:text-gold-200 lg:flex"
        aria-label="Scroll down"
      >
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <span className="bob [--bob-dur:1.6s] [--bob-y:6px]">
          <ChevronDown className="size-5" />
        </span>
      </a>
    </section>
  );
}
