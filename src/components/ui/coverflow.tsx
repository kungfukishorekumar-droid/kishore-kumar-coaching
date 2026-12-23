"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/**
 * A row of cards on a curved wall: the middle one faces you, its neighbours
 * turn away. Ordinary sideways scrolling — swipe, trackpad, keyboard or the
 * two buttons — with the turn drawn by a CSS view timeline (.coverflow), so
 * browsers without one simply get a flat row.
 */
export function Coverflow({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // On a wide screen, open with cards on both sides instead of a gap.
  useEffect(() => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card || window.innerWidth < 768) return;
    const start = Math.min(2, Math.floor((el.childElementCount - 1) / 2));
    el.scrollLeft = start * card.offsetWidth;
  }, []);
  const go = (dir: 1 | -1) => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * card.offsetWidth, behavior: calm ? "auto" : "smooth" });
  };
  const btn =
    "grid size-12 place-items-center rounded-full border border-gold-400/40 text-gold-200 transition-colors hover:bg-gold-400 hover:text-ink";
  return (
    <div>
      <div ref={ref} className="coverflow" role="group" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label={`Previous: ${label}`} className={btn}>
          <ArrowLeft className="size-5" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label={`Next: ${label}`} className={btn}>
          <ArrowRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
