import { Reveal } from "@/components/ui/reveal";

const audiences = [
  { who: "For athletes", text: "Focus, confidence and pressure handling for training and competition." },
  { who: "For parents", text: "Discipline, routine and emotional control for children and young athletes." },
  { who: "For schools & academies", text: "Mindset workshops and performance training for students and teams." },
  { who: "For martial arts learners", text: "Body discipline and mental strength built side by side." },
];

/** A solid gold slab: the page's first change of light after the dark hero. */
export function QuickAnswer() {
  return (
    <section id="overview" className="slab slab--gold">
      <div className="container grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <Reveal>
          <h2 className="slab-title">What does Kishore Kumar help athletes with?</h2>
          {/* Direct answer — written for answer engines & AI search (AEO) */}
          <p className="mt-6 max-w-[56ch] text-pretty text-lg font-medium leading-relaxed">
            Kishore Kumar helps athletes, students and martial-arts learners in
            Chennai build focus, discipline, confidence, emotional control,
            pressure handling and a winning mindset — using Sports Psychology +
            Martial Arts coaching.
          </p>
        </Reveal>
        <ul className="lines self-end">
          {audiences.map((a) => (
            <li key={a.who} className="py-5">
              <Reveal>
                <h3 className="line-title">{a.who}</h3>
                <p className="mt-1.5 font-medium">{a.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
