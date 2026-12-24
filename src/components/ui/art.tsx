import { cn } from "@/lib/utils";
import { ART, ART_KANJI, type ArtForm, type ArtVariant } from "@/lib/art";
import { Depth } from "@/components/ui/tilt-card";

/** A still of one of the five gold objects. Decorative, so alt is empty. */
export function Art({
  form,
  variant = 0,
  className,
  sizes = "320px",
  style,
  priority = false,
}: {
  form: ArtForm;
  variant?: ArtVariant;
  className?: string;
  sizes?: string;
  style?: React.CSSProperties;
  /** For art on the first screen: lazy, it waits behind every script. */
  priority?: boolean;
}) {
  const a = ART[form][variant];
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={a.avif} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={a.src}
        srcSet={a.srcSet}
        sizes={sizes}
        alt=""
        width={720}
        height={720}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  );
}

/**
 * Poster panel: coloured light, an outlined character and the object. The
 * panel clips, so the art lives on its surface; to stand an object off a
 * tilting card use <StandingArt>, outside anything that clips.
 */
export function Poster({
  form,
  variant = 0,
  className,
  sizes,
  bare = false,
}: {
  form: ArtForm;
  variant?: ArtVariant;
  className?: string;
  sizes?: string;
  /** Light and character only — a <StandingArt> supplies the object. */
  bare?: boolean;
}) {
  return (
    <div aria-hidden className={cn("poster", className)} data-form={form}>
      <span className="poster__kanji" data-w={ART_KANJI[form]} />
      <span className="poster__art">{!bare && <Art form={form} variant={variant} sizes={sizes} />}</span>
    </div>
  );
}

/** The object floating in front of a TiltCard, over the top of its poster. */
export function StandingArt({
  form,
  variant = 0,
  className,
  priority,
}: {
  form: ArtForm;
  variant?: ArtVariant;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Depth z={70} className={cn("standing-art", className)}>
      <Art form={form} variant={variant} sizes="224px" priority={priority} />
    </Depth>
  );
}
