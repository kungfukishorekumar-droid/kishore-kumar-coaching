import {
  MapPin,
  Phone,
  Star,
  ExternalLink,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SEO } from "@/lib/seo";
import { LeadLink } from "@/components/shared/lead-gate";
import { SITE } from "@/lib/site";

const localServices = [
  "Martial Arts Classes in Chennai",
  "Wushu Coaching in Chennai",
  "Athlete Mindset Coaching in Chennai",
  "Sports Psychology Workshops in Chennai",
  "Confidence & Discipline Training for Students",
  "School & Academy Workshops",
];

// A button only appears once its "#" is a real link.
// ⚠️ Replace "#" with your real Google Business Profile / Justdial / BookMyPlayer URLs.
const directories = [
  { label: "Google Business Profile", href: "#", color: "#4285F4" },
  { label: "Justdial", href: "#", color: "#1F7AE0" },
  { label: "BookMyPlayer", href: "#", color: "#16A34A" },
].filter((d) => d.href !== "#");

export function LocalSEOSection() {
  return (
    <section id="chennai" className="relative overflow-hidden py-24">
      <div className="container relative">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <Reveal>
          <h2 className="font-display text-fluid-3xl uppercase">
            Sports Psychology, Wushu &amp; Martial Arts Coaching in{" "}
            <span className="text-gradient-gold">Chennai</span>
          </h2>
          <p className="mt-4 text-pretty text-foreground/70">
            Kishore Kumar offers Sports Psychology + Martial Arts coaching for
            athletes, students, parents, schools, colleges, academies, gyms and
            martial-arts learners across Chennai — including{" "}
            {SEO.areasServed.slice(1).join(", ")} and nearby areas.
          </p>
        </Reveal>

        <ul className="lines">
          {localServices.map((title) => (
            <li key={title} className="line-title py-4">
              {title}
            </li>
          ))}
        </ul>
        </div>

        {/* NAP + directory CTAs */}
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl glass-gold p-6 sm:p-7 lg:flex-row">
            <div className="text-center lg:text-left">
              <div className="font-display text-lg font-bold">
                {SEO.brand}
              </div>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-foreground/65 lg:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4 text-gold-300" />
                  {SEO.address.locality}, {SEO.address.region}
                </span>
                <LeadLink
                  intent="I'm in Chennai and I'd like to know more about your coaching."
                  campaign="local-seo-phone"
                  className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-gold-200"
                >
                  <Phone className="size-4 text-gold-300" />
                  {SITE.phone}
                </LeadLink>
              </div>
            </div>

            {directories.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-2">
                {directories.map((d) => (
                  <a
                    key={d.label}
                    href={d.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold text-foreground/85 transition-colors hover:bg-white/5"
                    style={{ borderColor: `${d.color}55`, backgroundColor: `${d.color}14` }}
                  >
                    <Star className="size-3.5" style={{ color: d.color }} />
                    {d.label}
                    <ExternalLink className="size-3 opacity-60" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
