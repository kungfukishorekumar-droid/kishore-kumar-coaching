import { cn } from "@/lib/utils";

const SEGMENTS = 32;

/**
 * A gold band of words that circles whatever it is placed over, in true 3D:
 * its near side passes in front, its far side goes behind.
 *
 * CSS only, so it is there on the first paint of the slowest phone. The band
 * is a cylinder of flat facets that never move; the words slide through them.
 * Because each facet stays put, its lighting can be fixed by its angle — so
 * the band catches light like metal, and only one property animates.
 *
 * Its parent must be `transform-style: preserve-3d` with a perspective above,
 * and must sit in a container (`container-type: inline-size`): the band is
 * sized from the container's width. Words are drawn with attr() and the whole
 * thing is aria-hidden — it repeats text the page already has.
 */
export function WordRing({ words, className }: { words: readonly string[]; className?: string }) {
  const line = words.map((w) => `${w} ✦ `).join("");
  const text = line.repeat(4);
  return (
    <div aria-hidden className={cn("word-ring", className)}>
      {Array.from({ length: SEGMENTS }, (_, i) => {
        // 0 faces the viewer; ±16 is the far side.
        const k = i - SEGMENTS / 2;
        const angle = (k / SEGMENTS) * 360;
        const facing = Math.cos((angle * Math.PI) / 180);
        const front = facing > -0.08;
        // A broad light from the front and a tight highlight left of centre.
        const glint = Math.exp(-(((angle + 34) / 15) ** 2));
        const shade = front ? Math.max(0, 0.66 - facing * 0.66 - glint * 0.4) : 0;
        return (
          <span
            key={i}
            className={front ? "word-ring__face" : "word-ring__back"}
            style={
              {
                "--a": `${angle}deg`,
                "--k": k + SEGMENTS / 2,
                "--shade": shade.toFixed(3),
                "--glint": (glint * 0.55).toFixed(3),
              } as React.CSSProperties
            }
          >
            {front && (
              <span className="word-ring__slot">
                <span className="word-ring__text" data-w={text} />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
