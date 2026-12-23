import { Reveal } from "@/components/ui/reveal";
import { Art } from "@/components/ui/art";

const halves = [
  {
    name: "Martial arts builds",
    items: ["Body discipline", "Confidence through repetition", "Better routines"],
  },
  {
    name: "Sports psychology builds",
    items: ["Mind control", "Emotional strength", "Pressure response", "Comeback mindset"],
  },
];

/** Body and mind arrive from opposite sides and lock: the sword finds the ring. */
export function Solution() {
  return (
    <section id="solution" className="relative overflow-clip py-20 sm:py-24">
      <div className="container relative">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="slab-title">
            Train the Mind<span className="text-gradient-gold"> Like the Body</span>
          </h2>
        </Reveal>

        <div aria-hidden className="fusion my-8">
          <div className="fusion-words">
            <span data-w="BODY" />
            <span data-w="MIND" />
          </div>
          <Art form="focus" className="fusion-ring" sizes="(min-width: 1024px) 544px, 300px" />
          <Art form="forge" className="fusion-sword" sizes="(min-width: 1024px) 640px, 320px" />
        </div>

        <Reveal>
          <p className="mx-auto max-w-[62ch] text-pretty text-center text-lg text-foreground/80">
            Martial arts builds discipline, control and consistency. Sports
            psychology builds focus, confidence, emotional control and pressure
            handling. Together, they help athletes perform with more clarity,
            calmness and confidence.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
          {halves.map((h, i) => (
            <Reveal key={h.name} className={i ? "md:text-right" : ""}>
              <h3 className={`font-semibold ${i ? "text-electric-300" : "text-gold-300"}`}>{h.name}</h3>
              <ul className="lines mt-3">
                {h.items.map((t) => (
                  <li key={t} className="line-title py-3">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
