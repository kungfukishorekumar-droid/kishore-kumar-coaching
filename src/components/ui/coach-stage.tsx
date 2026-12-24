import { TiltCard, Depth } from "@/components/ui/tilt-card";
import { WordRing } from "@/components/ui/word-ring";
import { Art } from "@/components/ui/art";
import { ART } from "@/lib/art";
import { CUTOUT } from "@/lib/media";
import { cn } from "@/lib/utils";

/**
 * On a phone the gold ring is the largest thing on the first screen, so it
 * sets the LCP. The phone size is understated on purpose: it is scenery,
 * turning, half hidden behind him.
 */
const HALO_SIZES = "(min-width: 1024px) 720px, 160px";

/**
 * Starts both hero pictures alongside the stylesheets rather than after them.
 * React hoists these to <head>, which matters: Chrome held the same hints back
 * until the CSS had arrived when they sat in the body. Browsers without AVIF
 * skip them (`type`) and find the WebP in the markup.
 */
export function CoachStagePreload() {
  return [
    { srcSet: ART.focus[0].avif, sizes: HALO_SIZES },
    { srcSet: CUTOUT.avif, sizes: CUTOUT.sizes },
  ].map(({ srcSet, sizes }) => (
    <link
      key={srcSet}
      rel="preload"
      as="image"
      type="image/avif"
      href={srcSet.split(" ")[0]} // without an href React leaves the link in the body
      imageSrcSet={srcSet}
      imageSizes={sizes}
      fetchPriority="high"
    />
  ));
}

/**
 * Kishore standing in real 3D space: the gyroscope behind his shoulders, the
 * band of words passing in front of and behind him, smaller objects drifting
 * nearer the viewer. With a mouse the whole set turns together.
 */
export function CoachStage({ words, className }: { words: readonly string[]; className?: string }) {
  return (
    <TiltCard max={9} lift={0} glare={false} perspective={1300} className={cn("coach-stage", className)}>
      <Depth z={-90} className="coach-halo">
        <Art form="focus" sizes={HALO_SIZES} priority />
      </Depth>
      <picture className="contents">
        <source type="image/avif" srcSet={CUTOUT.avif} sizes={CUTOUT.sizes} />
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
      </picture>
      <WordRing words={words} className="coach-ring" />
      <Depth z={130} className="coach-float coach-float--a">
        <Art form="fire" className="bob" sizes="(min-width: 1024px) 180px, 90px" />
      </Depth>
      <Depth z={90} className="coach-float coach-float--b">
        <Art form="flow" variant={2} className="bob [--bob-dur:7s]" sizes="(min-width: 1024px) 180px, 90px" />
      </Depth>
    </TiltCard>
  );
}
