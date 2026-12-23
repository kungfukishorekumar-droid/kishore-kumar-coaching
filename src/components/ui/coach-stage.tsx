import { TiltCard, Depth } from "@/components/ui/tilt-card";
import { WordRing } from "@/components/ui/word-ring";
import { Art } from "@/components/ui/art";
import { CUTOUT } from "@/lib/media";
import { cn } from "@/lib/utils";

/**
 * Kishore standing in real 3D space: the gyroscope behind his shoulders, the
 * band of words passing in front of and behind him, smaller objects drifting
 * nearer the viewer. With a mouse the whole set turns together.
 */
export function CoachStage({ words, className }: { words: readonly string[]; className?: string }) {
  return (
    <TiltCard max={9} lift={0} glare={false} perspective={1300} className={cn("coach-stage", className)}>
      <Depth z={-90} className="coach-halo">
        <Art form="focus" sizes="(min-width: 1024px) 720px, 400px" />
      </Depth>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={CUTOUT.src}
        srcSet={CUTOUT.srcSet}
        sizes={CUTOUT.sizes}
        alt="Kishore Kumar — Sports Psychology & Martial Arts Coach, Chennai"
        className="coach-figure"
        width={CUTOUT.width}
        height={CUTOUT.height}
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <WordRing words={words} className="coach-ring" />
      <Depth z={130} className="coach-float coach-float--a">
        <Art form="fire" className="bob" sizes="180px" />
      </Depth>
      <Depth z={90} className="coach-float coach-float--b">
        <Art form="flow" variant={2} className="bob [--bob-dur:7s]" sizes="180px" />
      </Depth>
    </TiltCard>
  );
}
