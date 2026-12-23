"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadCta } from "@/components/shared/lead-gate";
import { Reveal } from "@/components/ui/reveal";

const TRIALS = 18;
const SHOW_MS = 850;

type Kind = "go" | "no";
type Target = { n: number; kind: Kind; x: number; y: number };
type Score = { times: number[]; missed: number; falseTaps: number };

const EMPTY: Score = { times: [], missed: 0, falseTaps: 0 };

/** 13 gold (the opener plus twelve) and 5 blue, in random order, never opening on a blue. */
function deal(): Kind[] {
  const deck: Kind[] = [...Array<Kind>(12).fill("go"), ...Array<Kind>(5).fill("no")];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return ["go", ...deck];
}

/**
 * Focus drill — a go / no-go game, about twenty seconds long: hit the gold,
 * leave the blue. It lets a visitor feel "attention under pressure" instead of
 * reading about it. A game, and labelled as one; nothing is stored or sent.
 */
export function FocusDrill() {
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const [target, setTarget] = useState<Target | null>(null);
  const [burst, setBurst] = useState<(Target & { good: boolean }) | null>(null);
  const [score, setScore] = useState<Score>(EMPTY);
  const deck = useRef<Kind[]>([]);
  const shownAt = useRef(0);
  const live = useRef<Target | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const arena = useRef<HTMLDivElement>(null);

  const next = useCallback((n: number) => {
    live.current = null;
    setTarget(null);
    clearTimeout(timer.current);
    if (n >= TRIALS) {
      timer.current = setTimeout(() => setPhase("done"), 450);
      return;
    }
    timer.current = setTimeout(
      () => {
        const t: Target = {
          n,
          kind: deck.current[n],
          x: 18 + Math.random() * 64,
          y: 20 + Math.random() * 60,
        };
        live.current = t;
        shownAt.current = performance.now();
        setTarget(t);
        timer.current = setTimeout(() => {
          if (t.kind === "go") setScore((s) => ({ ...s, missed: s.missed + 1 }));
          next(n + 1);
        }, SHOW_MS);
      },
      250 + Math.random() * 350
    );
  }, []);

  const strike = useCallback(() => {
    const t = live.current;
    if (!t) return;
    const ms = performance.now() - shownAt.current;
    const good = t.kind === "go";
    setScore((s) =>
      good ? { ...s, times: [...s.times, ms] } : { ...s, falseTaps: s.falseTaps + 1 }
    );
    setBurst({ ...t, good });
    next(t.n + 1);
  }, [next]);

  const start = () => {
    deck.current = deal();
    setScore(EMPTY);
    setBurst(null);
    setPhase("running");
    arena.current?.focus({ preventScroll: true });
    next(0);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (phase !== "running") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      e.preventDefault();
      if (!e.repeat) strike();
    };
    // Leaving the tab ends the round rather than scoring a row of misses.
    const onHide = () => {
      if (!document.hidden) return;
      clearTimeout(timer.current);
      live.current = null;
      setTarget(null);
      setPhase("idle");
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [phase, strike]);

  const hits = score.times.length;
  const golds = hits + score.missed;
  const avg = hits ? Math.round(score.times.reduce((a, b) => a + b, 0) / hits) : null;
  const word =
    score.falseTaps === 0 && score.missed === 0
      ? "Clean round."
      : score.falseTaps > score.missed
        ? "Fast hands. Now hold them back."
        : score.missed > 0
          ? "Some gold got past you."
          : "Nearly clean.";

  return (
    <section id="focus-drill" className="relative py-20 sm:py-24">
      <div className="container">
        <Reveal className="mb-8 grid items-end gap-4 lg:grid-cols-[1.2fr_1fr]">
          <h2 className="slab-title">
            Can you hold <span className="text-gradient-gold">your focus?</span>
          </h2>
          <p className="max-w-[52ch] text-lg text-foreground/80 lg:justify-self-end">
            Twenty seconds. Hit the gold circles. Leave the blue diamonds alone.
            Stopping yourself is the hard part, and it is the part that decides
            matches.
          </p>
        </Reveal>

        <div ref={arena} tabIndex={-1} className="drill outline-none">
          {phase === "running" && (
            <span aria-hidden className="absolute left-5 top-4 font-display text-2xl tabular-nums text-foreground/60">
              {(target?.n ?? burst?.n ?? 0) + 1} / {TRIALS}
            </span>
          )}

          {burst && phase === "running" && (
            <span
              key={`b${burst.n}`}
              aria-hidden
              className="drill-burst"
              style={
                { left: `${burst.x}%`, top: `${burst.y}%`, "--b": burst.good ? "#f0cf85" : "#ef4444" } as React.CSSProperties
              }
            />
          )}

          {target && (
            <button
              key={target.n}
              type="button"
              tabIndex={-1}
              className="drill-target"
              data-kind={target.kind}
              aria-label={target.kind === "go" ? "Gold: hit" : "Blue: leave"}
              style={{ left: `${target.x}%`, top: `${target.y}%` }}
              // pointerdown, not click: a click only lands on release.
              onPointerDown={(e) => {
                e.preventDefault();
                strike();
              }}
            />
          )}

          {phase === "idle" && (
            <div className="absolute inset-0 grid place-content-center justify-items-center gap-6 p-6 text-center">
              <div aria-hidden className="flex items-center gap-10">
                {(["go", "no"] as const).map((k) => (
                  <span key={k} className="grid justify-items-center gap-1">
                    <span className="drill-target !relative !m-0 !animate-none" data-kind={k} />
                    <span className="font-display text-2xl uppercase">{k === "go" ? "Hit" : "Leave"}</span>
                  </span>
                ))}
              </div>
              <Button type="button" size="lg" onClick={start}>
                <Play className="size-4" />
                Start the drill
              </Button>
              <p className="hidden text-sm text-foreground/60 [@media(hover:hover)]:block">Click, or press Space.</p>
            </div>
          )}

          {phase === "done" && (
            <div role="status" className="absolute inset-0 grid place-content-center gap-6 p-5 text-center">
              <p className="font-display text-[clamp(2.2rem,6vw,4.5rem)] uppercase leading-[0.9]">{word}</p>
              <dl className="mx-auto flex gap-6 sm:gap-14">
                {[
                  ["Reaction", avg === null ? "–" : `${avg}ms`],
                  ["Gold hit", `${hits}/${golds}`],
                  ["Blue hit", `${score.falseTaps}`],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col-reverse">
                    <dt className="text-sm text-foreground/70">{k}</dt>
                    <dd className="font-display text-4xl tabular-nums text-gold-200 sm:text-6xl">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <LeadCta
                  size="lg"
                  intent="I tried the focus drill on your site and I'd like to train my focus."
                  campaign="focus-drill"
                >
                  Train this with Kishore
                  <ArrowRight className="size-4" />
                </LeadCta>
                <Button type="button" size="lg" variant="outline" onClick={start}>
                  <RotateCcw className="size-4" />
                  Go again
                </Button>
              </div>
            </div>
          )}
        </div>
        <p className="mt-3 text-sm text-foreground/60">
          A game, not an assessment. Your score stays on this screen.
        </p>
      </div>
    </section>
  );
}
