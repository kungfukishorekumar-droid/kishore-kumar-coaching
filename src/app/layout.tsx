import { shareImages } from "@/lib/og-cards";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { SEO } from "@/lib/seo";
import { buildCsp, CRM_INBOX_HOST } from "@/lib/csp.mjs";
import { LeadGateProvider } from "@/components/shared/lead-gate";
import { MotionProvider } from "@/components/providers/motion-provider";
import { RevealObserver } from "@/components/ui/reveal-observer";
import { GlowTracker } from "@/components/ui/glow-tracker";
import { BladeCut } from "@/components/ui/blade-cut";
import "./globals.css";
import "./scenes.css";

/**
 * Type system — Bebas Neue + Inter, matching the workshop page's stack.
 *
 *  display (Bebas Neue)  headlines. A tall condensed poster face — the whole
 *                        point of it is impact at large sizes.
 *                        Two constraints it imposes, both handled in
 *                        globals.css rather than across 25 files:
 *                          • no lowercase — every glyph renders as a capital,
 *                            so display text is inherently all-caps;
 *                          • one weight (400) — any bold utility would make
 *                            the browser fake it and smear the strokes, so
 *                            .font-display is pinned to 400 and hierarchy
 *                            comes from size instead.
 *  body    (Inter)       running text, and figures. Inter's tabular numerals
 *                        cover the counters and countdown, which is why no
 *                        separate mono face is loaded.
 *
 * The files live in src/assets/fonts, NOT next/font/google. That downloads from
 * Google twice per build (server and client bundles), and on 24 Dec 2026 the two
 * downloads differed: the HTML asked for one generated class, the CSS defined
 * another, and all body text on the live site fell back to Times.
 *
 * Each face is Google's own latin and latin-ext split. The ext file (₹ and
 * accented letters) downloads only on pages that use it; globals.css joins the
 * pairs into --font-body and --font-display.
 */
const bebasNeue = localFont({
  src: "../assets/fonts/bebas-neue-latin.woff2",
  weight: "400",
  variable: "--font-display-latin",
  display: "swap",
});

const bebasNeueExt = localFont({
  src: "../assets/fonts/bebas-neue-latin-ext.woff2",
  weight: "400",
  variable: "--font-display-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

// Variable font: one file covers every weight used (400–700).
const inter = localFont({
  src: "../assets/fonts/inter-latin.woff2",
  weight: "400 700",
  variable: "--font-body-latin",
  display: "swap",
});

const interExt = localFont({
  src: "../assets/fonts/inter-latin-ext.woff2",
  weight: "400 700",
  variable: "--font-body-ext",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

// Single source of truth (env-driven) — see resolveSiteUrl() in lib/seo.ts.
// Previously hardcoded here, which meant a deploy on any other origin still
// emitted canonical/OG URLs pointing at kishorekumar.coach.
const SITE_URL = SEO.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Kishore Kumar | Sports Psychology & Martial Arts, Chennai",
    template: "%s | Kishore Kumar",
  },
  description:
    "Sports psychology, athlete mindset coaching and Wushu martial arts discipline in Chennai for athletes, students, parents, schools and academies.",

  keywords: [
    // Primary intent keywords
    "sports psychology Chennai",
    "martial arts coach Chennai",
    "athlete mindset coach Chennai",
    "Wushu coach Chennai",
    "sports psychology coach India",
    // Long-tail / conversational
    "how to build focus for athletes",
    "confidence training for athletes Chennai",
    "focus training for students Chennai",
    "mental training for martial arts",
    "sports psychology workshop for schools",
    // Brand / entity
    "Kishore Kumar sports psychologist",
    "Kishore Kumar martial arts",
    "Spartacus Martial Arts Chennai",
    "Warrior Mind Method",
    // GEO variations
    "martial arts classes Otteri Chennai",
    "martial arts classes Perambur Chennai",
    "Wushu training Chennai",
    "athlete mindset coaching India",
    // Service keywords
    "martial arts classes Chennai",
    "school workshop sports psychology",
    "mindset coaching for competitive athletes",
    "pressure handling training athletes",
  ],

  authors: [{ name: "Kishore Kumar", url: SITE_URL }],
  creator: "Kishore Kumar",
  publisher: "Spartacus Martial Arts Chennai",

  alternates: {
    canonical: SITE_URL,
    languages: { "en-IN": SITE_URL },
    // Advertises the feed sitewide, so readers and crawlers auto-discover it.
    types: {
      "application/rss+xml": [
        { url: "/blog/rss.xml", title: "Kishore Kumar — Blog" },
      ],
    },
  },

  openGraph: {
    images: shareImages("home").og,
    type: "website",
    locale: "en_IN",
    title:
      "Kishore Kumar | Sports Psychology & Martial Arts Coach in Chennai",
    description:
      "Train Your Mind Like a Warrior. Perform Like a Champion. Sports psychology + martial arts coaching for athletes, students, parents, schools and academies in Chennai.",
    url: SITE_URL,
    siteName: "Kishore Kumar — Spartacus Martial Arts Chennai",
    // No `images` here: every route has a generated opengraph-image (a 1200×630
    // PNG made at build time — see src/lib/og.tsx), which Next adds itself.
  },

  twitter: {
    images: shareImages("home").twitter,
    card: "summary_large_image",
    title: "Kishore Kumar | Sports Psychology & Martial Arts Coach",
    description:
      "Train Your Mind Like a Warrior. Perform Like a Champion. Athlete mindset + martial arts coaching in Chennai.",
    // No `images`: with none set, X falls back to the page's og:image — the
    // generated card. Setting one here pinned every page to the same banner.
  },

  icons: {
    // SVG for browsers that take it; a 48px PNG because Google shows search
    // result favicons at multiples of 48px; and a real PNG apple-touch-icon —
    // iOS ignores SVG there, so "Add to Home Screen" used to get a screenshot.
    // PNGs are generated by scripts/generate-icons.mjs.
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icons/favicon-48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  // Google Search Console verification. This is a second, independent method
  // from the DNS TXT record — either alone verifies the property, and having
  // both means a DNS change can't accidentally un-verify the site.
  verification: { google: "k7Z30AyqlrGJ_pfaErNYKwxp7BPgPKMynfF1Z6Dhz58" },

  category: "sports coaching",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // lang="en-IN" signals Indian English locale to search engines + screen readers
    // suppressHydrationWarning: the pre-paint script in <head> adds
    // `reveal-on` / `reveal-ready` to this element's class list before React
    // hydrates. It silences the mismatch for <html>'s own attributes only.
    <html
      suppressHydrationWarning
      lang="en-IN"
      className={`dark ${bebasNeue.variable} ${bebasNeueExt.variable} ${interExt.variable} ${inter.variable}`}
    >
      <head>
        {/* CSP in the document itself. Hostinger's Force-HTTPS layer replaces
            our Content-Security-Policy response header on every request, so
            this copy is the one that actually reaches visitors. See
            src/lib/csp.mjs. First in <head> on purpose: a meta policy only
            governs what is parsed after it. */}
        <meta
          httpEquiv="Content-Security-Policy"
          content={buildCsp({ isProd: process.env.NODE_ENV === "production", forMeta: true })}
        />
        {/* Warm the connection warriorcrm.js posts page views into. Lighthouse
            measured ~170ms of DNS + TCP + TLS on first contact otherwise.
            crossOrigin because those requests are CORS fetches — a preconnect
            without it opens a connection the fetch cannot reuse. */}
        <link rel="preconnect" href={CRM_INBOX_HOST} crossOrigin="anonymous" />
        {/* Arms the <Reveal> entrances before first paint, so revealed content
            never flashes visible and then disappears. Failsafe: if the
            observer has not arrived within 4s (script blocked, chunk failed,
            very slow device), un-arm — everything renders in place rather
            than staying hidden. See RevealObserver. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(d){d.classList.add('reveal-on');setTimeout(function(){if(!d.classList.contains('reveal-ready'))d.classList.remove('reveal-on')},4000)})(document.documentElement)",
          }}
        />
      </head>
      <body>
        {/* Keyboard users land here first — lets them jump the navbar entirely */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-400 focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {/* Holds the single lead-capture modal every WhatsApp CTA opens. It
            wraps the whole tree so a CTA on any page — including the
            server-rendered blog and programme pages — can reach it. */}
        <MotionProvider>
          <LeadGateProvider>{children}</LeadGateProvider>
        </MotionProvider>
        <RevealObserver />
        <GlowTracker />
        <BladeCut />

        {/* WarriorCRM — anonymous visitor analytics + lead backup.
            Analytics: page views with traffic source, campaign and device, so
            the CRM can show how many people looked vs. how many registered. No
            cookies, no personal data, no cross-site tracking, Do Not Track
            honoured — nothing here needs a consent banner.
            Backup: it also watches the lead-gate form. Leads already go server
            side via /api/lead; this is the fallback for when that path breaks,
            and the CRM drops duplicates by phone number so it cannot double
            count. afterInteractive keeps it off the critical render path.
            Setup notes live in the CRM repo: CONNECT-WEBSITES.md */}
        {/* data-track="off": visits are counted by track.js below, so this
            script keeps only its lead-backup job. With both counting, every
            page view landed in the CRM twice. */}
        <Script
          src="https://crm.spartacusmartialarts.com/warriorcrm.js"
          data-site="kishorekumarcoach.com"
          data-track="off"
          strategy="afterInteractive"
        />
        {/* WarriorCRM visitor tracker (Kishore's choice, 2026-12-20). A plain
            <script>, not next/script: track.js reads its data-site through
            document.currentScript and quits when that is null, which it is
            for a script Next injects after hydration. async keeps it off the
            render path. It counts the landing page of each visit only —
            unlike warriorcrm.js it does not follow client-side navigation. */}
        <script
          src="https://crm.spartacusmartialarts.com/track.js"
          data-site="kishorekumarcoach.com"
          async
        />
      </body>
    </html>
  );
}
