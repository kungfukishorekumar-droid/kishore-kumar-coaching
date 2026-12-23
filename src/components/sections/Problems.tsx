import { Reveal } from "@/components/ui/reveal";
import { PROBLEMS } from "@/lib/site";

/** Where each thought comes from, in vw / vh off centre. Fixed, not random. */
const FROM = [
  [-34, -22], [30, 18], [-26, 26], [36, -20], [0, 34],
  [-38, 6], [28, 28], [-20, -32], [38, 4], [0, -30],
];

/**
 * The Noise — scrolling flies you through the thoughts that cost matches.
 *
 * An ordinary list. Where the browser has scroll-driven animation, the list is
 * pinned and each item comes out of the distance and passes the viewer
 * (.noise-* in scenes.css); elsewhere, and with reduced motion, it reads down
 * the page as normal.
 */
export function Problems() {
  return (
    <section id="problems" className="relative pt-24">
      <div className="container">
        <Reveal className="mb-6">
          <h2 className="slab-title">
            Talent isn&apos;t the problem. <br />
            <span className="text-gradient-gold">The mind is untrained.</span>
          </h2>
          <p className="mt-5 max-w-[52ch] text-pretty text-lg text-foreground/75">
            Sound familiar? These are the silent performance killers we train
            away — for athletes, students and young competitors.
          </p>
        </Reveal>
      </div>
      <div className="noise-track" style={{ "--n": PROBLEMS.length } as React.CSSProperties}>
        <div className="noise-stage">
          <div aria-hidden className="noise-frames">
            {Array.from({ length: 22 }, (_, j) => (
              <i key={j} style={{ "--j": j } as React.CSSProperties} />
            ))}
          </div>
          <ul className="noise-list container">
            {PROBLEMS.map((p, i) => (
              <li
                key={p.title}
                style={{ "--i": i, "--x": FROM[i % 10][0], "--y": FROM[i % 10][1] } as React.CSSProperties}
              >
                <h3 className="noise-title">{p.title}</h3>
                <p className="mt-3 max-w-[17.5rem] text-pretty text-foreground/80 sm:max-w-md sm:text-lg">{p.desc}</p>
              </li>
            ))}
          </ul>
          <span aria-hidden className="noise-end" />
        </div>
      </div>
    </section>
  );
}
