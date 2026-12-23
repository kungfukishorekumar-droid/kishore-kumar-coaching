"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { WarriorEmblem } from "@/components/ui/warrior-emblem";
import { ThreeScene } from "./scene-host";
import { fiveForms, singleForm, type FormName } from "./forms";

/**
 * The stage behind the Method section: it stays put (position: sticky) while
 * the five pillar panels — ordinary HTML — scroll over it. The page's scroll
 * is never intercepted; the stage only reads where its track is.
 */
export function FormsStage({
  pillars,
}: {
  pillars: { tag: string; kanji: string; id: string }[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  /** 0…n: panel i is centred on screen at i + 0.5. */
  const progress = useCallback(() => {
    const track = ref.current?.parentElement;
    if (!track) return 0;
    const box = track.getBoundingClientRect();
    if (!box.height) return 0;
    return ((window.innerHeight / 2 - box.top) / box.height) * pillars.length;
  }, [pillars.length]);

  const factory = useMemo(() => fiveForms(progress), [progress]);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setActive(Math.max(0, Math.min(pillars.length - 1, Math.floor(progress()))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [progress, pillars.length]);

  return (
    <div ref={ref} className="forms-stage" data-active={pillars[active].tag.toLowerCase()}>
      <div aria-hidden className="forms-wash" />
      <div aria-hidden className="forms-kanji">
        {pillars.map((p, i) => (
          <span key={p.tag} data-w={p.kanji} className={cn(i === active && "is-on")} />
        ))}
      </div>
      <ThreeScene
        className="absolute inset-0"
        factory={factory}
        rootMargin="900px"
        antialias
        fallback={
          <div className="forms-fallback">
            <WarriorEmblem className="size-full" />
          </div>
        }
      />
      <nav aria-label="Method pillars" className="forms-index">
        {pillars.map((p, i) => (
          <a key={p.tag} href={`#${p.id}`} aria-current={i === active ? "step" : undefined}>
            <span>{p.tag}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

/** One form, resting on its own. Decorative: the page around it says it in words. */
export function FormObject({
  form,
  className,
  distance,
  tilt,
  rest,
  loadWhen = "visible",
}: {
  form: FormName;
  className?: string;
  distance?: number;
  tilt?: number;
  rest?: number;
  /** "idle" for objects near the top of a page: load after it has settled. */
  loadWhen?: "visible" | "idle";
}) {
  const factory = useMemo(
    () => singleForm(form, { distance, tilt, rest }),
    [form, distance, tilt, rest]
  );
  return (
    <ThreeScene className={className} factory={factory} loadWhen={loadWhen} antialias fallback={null} />
  );
}
