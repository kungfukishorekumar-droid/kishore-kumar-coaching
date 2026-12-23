// Fully prerendered at build time. The comment that used to sit here described
// 24-hour ISR, but no `revalidate` was ever exported, so nothing on this page
// refreshes between deploys — worth knowing before adding anything time-
// sensitive here (see the workshop date handling in WorkshopSection).

import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { FloatingCTA } from "@/components/shared/FloatingCTA";
import { BackToTop } from "@/components/shared/BackToTop";
import { AmbientBackground } from "@/components/ui/ambient-background";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { KineticBand } from "@/components/ui/kinetic-band";
import { SectionDivider } from "@/components/ui/section-divider";
import { JsonLd } from "@/components/seo/JsonLd";
import { CUTOUT } from "@/lib/media";

import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { QuickAnswer } from "@/components/sections/QuickAnswer";
import { Problems } from "@/components/sections/Problems";
import { Solution } from "@/components/sections/Solution";
import { WarriorMindMethod } from "@/components/sections/WarriorMindMethod";
import { FocusDrill } from "@/components/sections/FocusDrill";
import { Coach } from "@/components/sections/Coach";
import { Programs } from "@/components/sections/Programs";
import { WorkshopSection } from "@/components/sections/WorkshopSection";
import { LocalSEOSection } from "@/components/sections/LocalSEOSection";
import { Reviews } from "@/components/sections/Reviews";
import { Institutions } from "@/components/sections/Institutions";
import { LeadForm } from "@/components/sections/LeadForm";
import { CustomGPT } from "@/components/sections/CustomGPT";
import { LatestArticles } from "@/components/sections/LatestArticles";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-ink text-foreground">
      {/* Start the LCP portrait downloading before the Hero component parses.
          Next hoists this to <head>. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <link
        rel="preload"
        as="image"
        href={CUTOUT.src}
        imageSrcSet={CUTOUT.srcSet}
        imageSizes={CUTOUT.sizes}
        fetchPriority="high"
      />
      <JsonLd />
      <AmbientBackground />
      <ScrollProgress />
      <Navbar />
      {/*
        Dividers mark the chapter breaks in the scroll-told story — between the
        problem, the method, the offer, the proof and the ask. They're placed at
        the narrative seams rather than between every section, so they stay a
        signal instead of decoration.
      */}
      <main id="main">
        {/* 1 */} <Hero />
        <Stats />
        {/* 2 */} <QuickAnswer />
        {/* 3 */} <Problems />
        {/* 4 */} <Solution />
        {/* Kinetic type — the five pillars run past on the way into the Method */}
        <KineticBand
          top={["Focus", "Fire", "Flow", "Forge", "Fight"]}
          bottom={["Train the mind", "Like the body", "心技体"]}
        />
        {/* 5 — the signature: five sculpted 3D pillars, told by the scroll.
            three.js loads on approach, long after the hero has painted. */}
        <WarriorMindMethod />
        {/* The method, felt: a 20-second go / no-go game */}
        <FocusDrill />
        {/* 6 — the coach: credentials, right before the offer */} <Coach />
        <SectionDivider className="container max-w-3xl" />
        {/* 7 */} <Programs />
        {/* Workshop */} <WorkshopSection />
        {/* 8 */} <LocalSEOSection />
        <SectionDivider className="container max-w-3xl" tint="electric" />
        {/* 9 */} <Reviews />
        {/* 10 */} <Institutions />
        {/* 11 */} <LeadForm />
        {/* 12 */} <CustomGPT />
        {/* Blog teaser — in-content links from the strongest page on the domain */}
        <LatestArticles />
        {/* 13 */} <FAQ />
        <KineticBand
          top={["Train your mind", "Like a warrior"]}
          bottom={["Perform like a champion", "Mind · Skill · Body"]}
        />
        {/* 14 */} <FinalCTA />
      </main>
      <Footer />
      <FloatingCTA />
      <BackToTop />
    </div>
  );
}
