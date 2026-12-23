# Prompt: turn kishorekumarcoach.com into a 3D website

## Role

You are a creative developer and art director. You build award-level 3D websites
that still load fast on a mid-range Android phone. Work inside the existing
Next.js 16 / React 18 / Tailwind / three.js codebase. Do not start again.

## Who it is for

Kishore Kumar: sports psychologist, National Wushu Medalist and martial arts
coach in Chennai. Visitors are athletes, students, parents, schools and
academies, mostly on phones. The page has one job: **get a visitor to book a
free call.**

## What is wrong today

1. The only 3D object is a generic wireframe ball, two-thirds of the way down.
2. The hero's particles sit on top of the text and read as dust, not depth.
3. Almost every section is the same grid of dark cards, so nothing stands out.
4. The hero has four competing buttons.
5. On a phone the page is 32 screens long. Reviews alone take about five.
6. The Reviews section shows the word "(placeholder)" and has three buttons
   that go nowhere.

## The idea: Five Forms

A martial artist learns *forms*. The Warrior Mind Method has five pillars, so
each one becomes a sculpted gold object, and scrolling moves the visitor from
one to the next. Every object must **act out** its pillar, not just decorate it.

| Pillar | Object | What it does as you scroll |
|---|---|---|
| Focus | Gyroscope of gold rings around a blue eye | Tumbling rings swing into line and lock on the centre |
| Fire | Twisted golden flame with rising embers | Turns so its flutes appear to climb |
| Flow | A silk sash moving through the air | Never stops, never kinks |
| Forge | A jian, the straight sword of Wushu | Arrives glowing hot and cools to polished steel |
| Fight | An armoured sphere with a bright core | Shatters under pressure, then snaps back together |

## Scenes

### 1. Hero: the ring
- A gold band carrying FOCUS ✦ FIRE ✦ FLOW ✦ FORGE ✦ FIGHT circles the
  portrait in true 3D: in front of him, then behind him. Never across his face.
- CSS 3D only, so it shows on first paint on every phone and costs no download.
- On a computer, the portrait and ring turn together toward the pointer.
- Remove the particle field and the floating badges. Keep the 3D floor.
- One gold button, one quiet button, one text link.

### 2. The Method: Five Forms (the signature moment)
- A full-screen 3D stage stays in place while the five pillars scroll past it
  as normal text. **Never hijack the scroll.**
- Real metal: physically based gold lit by a studio light set, not wireframes.
- Computer: words left, object right. Phone: object above, words below.
- A small five-step index shows where you are and jumps to any pillar.

### 3. Programs
- Each program page gets the form that matches its focus, beside the facts.

### 4. Closing: the sword
- The jian returns among embers behind the last call to action, so the page ends
  on an image from the story it told.

## Graphic design

- Keep the brand: ink black, gold, electric blue, Bebas Neue and Inter.
- Gold means "important". Blue is the counter-light, used sparingly.
- Large outlined kanji and numerals set the scale in the Method section.
- Depth comes from light, overlap and size. Do not add more glow blobs.

## Motion

- One big moment per screen. Everything around it stays calm.
- Scroll drives the story; time only adds breathing.
- Objects travel with the page as it scrolls, so they feel physically there.

## UX

- Remove the wireframe block: the Five Forms replace it.
- Phone: reviews become a swipe row.
- Never show placeholder figures or links that go nowhere.
- Tap targets at least 44px. No sideways scrolling at 360px and up.

## Rules that must not break

- **Speed:** three.js never loads for the first screen. It loads only when a 3D
  section is near, pauses off screen, and frees its memory on leaving. Mobile
  Lighthouse performance stays within 3 points of today; layout shift stays 0.
- **Fallback:** no WebGL, data saver or reduced motion still gives a finished
  page with all text.
- **SEO:** one H1; all pillar text stays real HTML; structured data unchanged.
- **Accessibility:** Lighthouse 100; decoration hidden from screen readers; the
  index works by keyboard.
- **Honesty:** no invented facts, ratings, awards or quotes.
- **Security:** no new outside hosts, no 3D model downloads, no secrets.

## Done when

- [ ] Checked by eye at 1440px, 1280px, 768px and 390px
- [ ] All five objects can be recognised with the text covered
- [ ] No console errors; tests and the production build pass
- [ ] Lighthouse compared before and after
- [ ] Live site checked after deploy

---

## Part 2 — the whole site (2026-12-23)

Part 1 gave the homepage one 3D set piece. Part 2 carries that world through
every page, so the site reads as one designed thing.

**Idea.** A fight poster you can walk into. Five gold objects (focus, fire,
flow, forge, fight) are the only illustration on the site; everything else is
very large type, hairlines, and two solid colours.

| Scene | What happens | File |
| --- | --- | --- |
| Hero | Cut-out portrait between a giant word and an orbiting band of words | `Hero.tsx`, `coach-stage.tsx` |
| Gold slab | Direct answer in ink on solid gold, cut on the diagonal | `QuickAnswer.tsx` |
| The Noise | Scroll flies you through the ten problems | `Problems.tsx` |
| Fusion | Sword (body) finds the centre of the ring (mind) | `Solution.tsx` |
| Focus drill | A twenty-second go / no-go game | `FocusDrill.tsx` |
| Standing art | Objects float off the program cards as they tilt | `art.tsx` |
| Coverflow | Reviews on a curved wall | `coverflow.tsx` |
| Blue slab | Institutions: a different buyer, a different room | `Institutions.tsx` |
| Posters | Every article gets art from its own subject | `post-card.tsx` |
| Blade cut | Page change as one stroke of gold | `blade-cut.tsx` |

**Rules.** The art is stills rendered from the real 3D models, so a card costs
one ~25KB image, not WebGL. Scroll effects are CSS timelines behind
`@supports`; without them, or with reduced motion, each scene is a plain,
complete layout. All words are real HTML. Styles live in `src/app/scenes.css`.
