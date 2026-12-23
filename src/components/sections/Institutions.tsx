import { Check, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Art } from "@/components/ui/art";
import { LeadCta } from "@/components/shared/lead-gate";
import { INSTITUTIONS } from "@/lib/site";

const audiences = ["Schools", "Colleges", "Sports Academies", "Martial Arts Centers", "Gyms", "Coaches"];

/** The page's blue slab: a different buyer, so a different room. */
export function Institutions() {
  return (
    <section id="institutions" className="slab slab--blue">
      <div aria-hidden className="pointer-events-none absolute -right-[12%] top-[2%] w-[min(70vw,44rem)] opacity-90">
        <Art form="fight" className="slab-art h-auto w-full" sizes="(min-width: 1024px) 704px, 70vw" />
      </div>
      <div className="container relative">
        <Reveal>
          <h2 className="slab-title max-w-[11ch]">Bring the method to your whole team</h2>
          <p className="mt-6 max-w-[52ch] text-pretty text-lg text-white/90">
            Athlete mindset workshops for schools, colleges, academies, gyms and
            coaching teams — engaging, practical and built around real
            performance.
          </p>
          <p className="mt-4 max-w-[52ch] font-semibold">{audiences.join(" · ")}</p>
        </Reveal>

        <ul className="lines mt-12">
          {INSTITUTIONS.offers.map((o) => (
            <li key={o.title} className="py-5">
              <Reveal className="grid gap-1.5 md:grid-cols-2 md:items-center md:gap-10">
                <h3 className="line-title">{o.title}</h3>
                <p className="max-w-[56ch] text-white/90">{o.desc}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h3 className="line-title">Why institutions invite Kishore</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {INSTITUTIONS.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <LeadCta
            size="lg"
            className="w-full lg:w-auto"
            intent="we'd like to invite you for an athlete mindset workshop at our institution."
            campaign="institutions-invite-workshop"
            title="Invite Kishore for a Workshop"
          >
            Invite Kishore for Workshop
            <ArrowRight className="size-4" />
          </LeadCta>
        </Reveal>
      </div>
    </section>
  );
}
