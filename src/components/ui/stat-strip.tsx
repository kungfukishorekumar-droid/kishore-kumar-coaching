import { Counter } from "@/components/ui/counter";
import { STATS } from "@/lib/site";

/** The four figures at poster size, between hairlines. Home and About share it. */
export function StatStrip() {
  return (
    <ul className="grid grid-cols-2 border-y border-white/15 md:grid-cols-4">
      {STATS.map((s, i) => (
        <li
          key={s.label}
          className={`border-white/15 py-6 md:px-6 ${i % 2 ? "border-l pl-5" : "pr-3"} ${
            i > 1 ? "border-t md:border-t-0" : ""
          } ${i === 2 ? "md:border-l" : ""}`}
        >
          <span className="block font-display text-[clamp(3.4rem,8vw,6.5rem)] leading-[0.85] text-gradient-gold">
            <Counter to={s.value} suffix={s.suffix} />
          </span>
          <span className="mt-2 block text-sm text-foreground/70">{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
