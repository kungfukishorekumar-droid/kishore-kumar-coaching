import Link from "next/link";
import {
  Crosshair,
  Dumbbell,
  Flame,
  Heart,
  Gauge,
  ArrowRight,
  CalendarCheck,
} from "lucide-react";
import { Reveal, RevealGroup } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { FloatingShapes } from "@/components/ui/floating-shapes";
import { LeadCta } from "@/components/shared/lead-gate";
import { CREDENTIALS } from "@/lib/site";
import { PHOTOS } from "@/lib/media";

const benefits = [
  { icon: Crosshair, label: "Focus" },
  { icon: Dumbbell, label: "Discipline" },
  { icon: Flame, label: "Confidence" },
  { icon: Heart, label: "Emotional Control" },
  { icon: Gauge, label: "Pressure Handling" },
];

/**
 * The one place on the homepage that says who the coach is: portrait,
 * credentials, what athletes build with him. It sits between the Method and the
 * Programs, so the proof arrives right before the offer.
 */
export function Coach() {
  return (
    <section id="authority" className="relative overflow-hidden py-16 sm:py-24">
      <FloatingShapes
        shapes={[
          { className: "left-[4%] top-[12%]", size: 220, tint: "gold", duration: 15 },
          { className: "right-[5%] bottom-[10%]", size: 200, tint: "electric", duration: 17, delay: 1 },
        ]}
      />

      <div className="container relative">
        <Reveal>
          {/* One stage: photo and content share a single backdrop */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.07] shadow-card sm:rounded-[2.5rem]">
            <div className="absolute inset-0 bg-gradient-to-br from-navy-800/70 via-ink to-ink" />
            <div className="absolute inset-0 bg-radial-glow opacity-50" />

            <div className="relative grid lg:grid-cols-12">
              {/* the mask melts the photo into the panel: right edge on desktop, bottom on phones */}
              <div className="relative [mask-image:linear-gradient(to_bottom,black_65%,transparent)] lg:col-span-5 lg:[mask-image:linear-gradient(to_right,black_60%,transparent)]">
                <img
                  src={PHOTOS.heroWide.src}
                  srcSet={PHOTOS.heroWide.srcSet}
                  sizes="(min-width: 1024px) 1200px, 100vw"
                  alt={PHOTOS.heroWide.alt}
                  className="h-72 w-full object-cover object-[30%_10%] sm:h-[26rem] lg:absolute lg:inset-0 lg:h-full lg:object-[30%_center]"
                  width={1672}
                  height={941}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="relative space-y-6 p-5 sm:p-10 lg:col-span-7 lg:p-12">
                <div>
                  <span className="eyebrow">
                    <span className="h-px w-6 bg-gold-400" />
                    Your Coach
                  </span>
                  <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[1.04] tracking-tight sm:text-5xl">
                    Why Train With
                    <br />
                    <span className="text-gradient-gold drop-shadow-[0_1px_12px_rgba(207,156,58,0.14)]">
                      Kishore Kumar?
                    </span>
                  </h2>
                  <p className="mt-4 max-w-lg text-pretty text-foreground/70">
                    Where martial arts meets a winning mindset: a unique blend of
                    martial arts discipline, sports psychology, athlete mindset
                    coaching, and real performance experience.
                  </p>
                  <Link
                    href="/about/"
                    className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-gold-200 underline-offset-4 hover:underline"
                  >
                    More about Kishore Kumar
                    <ArrowRight className="size-4" />
                  </Link>
                </div>

                <RevealGroup className="grid grid-cols-2 gap-2 sm:gap-2.5" stagger={0.04}>
                  {CREDENTIALS.map((c) => (
                    <Reveal key={c.label} className="h-full">
                      <div className="flex h-full items-center gap-2.5 rounded-xl glass px-2.5 py-2.5 sm:px-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gold-400/12 text-gold-300 ring-1 ring-gold-400/20">
                          <Icon name={c.icon} className="size-4" />
                        </span>
                        <span className="text-[0.8125rem] font-medium leading-tight text-foreground/85 sm:text-sm">
                          {c.label}
                        </span>
                      </div>
                    </Reveal>
                  ))}
                </RevealGroup>

                <div>
                  <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.18em] text-foreground/60">
                    What athletes build
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {benefits.map((b) => (
                      <li
                        key={b.label}
                        className="inline-flex items-center gap-2 rounded-full glass-gold px-3 py-2 text-xs font-semibold text-foreground/90"
                      >
                        <b.icon className="size-4 text-gold-300" />
                        {b.label}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <LeadCta
                    size="lg"
                    intent="I'd like to book a free call."
                    campaign="authority-book-call"
                  >
                    <CalendarCheck className="size-4" />
                    Book Free Call
                  </LeadCta>
                  <Button asChild size="lg" variant="outline">
                    <a href="#institutions">
                      Invite for Workshop
                      <ArrowRight className="size-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
