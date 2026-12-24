import focus1s from "@/assets/art/focus-1-320.webp";
import focus1l from "@/assets/art/focus-1-720.webp";
import focus2s from "@/assets/art/focus-2-320.webp";
import focus2l from "@/assets/art/focus-2-720.webp";
import focus3s from "@/assets/art/focus-3-320.webp";
import focus3l from "@/assets/art/focus-3-720.webp";
import fire1s from "@/assets/art/fire-1-320.webp";
import fire1l from "@/assets/art/fire-1-720.webp";
import fire2s from "@/assets/art/fire-2-320.webp";
import fire2l from "@/assets/art/fire-2-720.webp";
import fire3s from "@/assets/art/fire-3-320.webp";
import fire3l from "@/assets/art/fire-3-720.webp";
import flow1s from "@/assets/art/flow-1-320.webp";
import flow1l from "@/assets/art/flow-1-720.webp";
import flow2s from "@/assets/art/flow-2-320.webp";
import flow2l from "@/assets/art/flow-2-720.webp";
import flow3s from "@/assets/art/flow-3-320.webp";
import flow3l from "@/assets/art/flow-3-720.webp";
import forge1s from "@/assets/art/forge-1-320.webp";
import forge1l from "@/assets/art/forge-1-720.webp";
import forge2s from "@/assets/art/forge-2-320.webp";
import forge2l from "@/assets/art/forge-2-720.webp";
import forge3s from "@/assets/art/forge-3-320.webp";
import forge3l from "@/assets/art/forge-3-720.webp";
import fight1s from "@/assets/art/fight-1-320.webp";
import fight1l from "@/assets/art/fight-1-720.webp";
import fight2s from "@/assets/art/fight-2-320.webp";
import fight2l from "@/assets/art/fight-2-720.webp";
import fight3s from "@/assets/art/fight-3-320.webp";
import fight3l from "@/assets/art/fight-3-720.webp";
import focus1320 from "@/assets/art/focus-1-320.avif";
import focus1480 from "@/assets/art/focus-1-480.avif";
import focus1720 from "@/assets/art/focus-1-720.avif";
import focus2320 from "@/assets/art/focus-2-320.avif";
import focus2480 from "@/assets/art/focus-2-480.avif";
import focus2720 from "@/assets/art/focus-2-720.avif";
import focus3320 from "@/assets/art/focus-3-320.avif";
import focus3480 from "@/assets/art/focus-3-480.avif";
import focus3720 from "@/assets/art/focus-3-720.avif";
import fire1320 from "@/assets/art/fire-1-320.avif";
import fire1480 from "@/assets/art/fire-1-480.avif";
import fire1720 from "@/assets/art/fire-1-720.avif";
import fire2320 from "@/assets/art/fire-2-320.avif";
import fire2480 from "@/assets/art/fire-2-480.avif";
import fire2720 from "@/assets/art/fire-2-720.avif";
import fire3320 from "@/assets/art/fire-3-320.avif";
import fire3480 from "@/assets/art/fire-3-480.avif";
import fire3720 from "@/assets/art/fire-3-720.avif";
import flow1320 from "@/assets/art/flow-1-320.avif";
import flow1480 from "@/assets/art/flow-1-480.avif";
import flow1720 from "@/assets/art/flow-1-720.avif";
import flow2320 from "@/assets/art/flow-2-320.avif";
import flow2480 from "@/assets/art/flow-2-480.avif";
import flow2720 from "@/assets/art/flow-2-720.avif";
import flow3320 from "@/assets/art/flow-3-320.avif";
import flow3480 from "@/assets/art/flow-3-480.avif";
import flow3720 from "@/assets/art/flow-3-720.avif";
import forge1320 from "@/assets/art/forge-1-320.avif";
import forge1480 from "@/assets/art/forge-1-480.avif";
import forge1720 from "@/assets/art/forge-1-720.avif";
import forge2320 from "@/assets/art/forge-2-320.avif";
import forge2480 from "@/assets/art/forge-2-480.avif";
import forge2720 from "@/assets/art/forge-2-720.avif";
import forge3320 from "@/assets/art/forge-3-320.avif";
import forge3480 from "@/assets/art/forge-3-480.avif";
import forge3720 from "@/assets/art/forge-3-720.avif";
import fight1320 from "@/assets/art/fight-1-320.avif";
import fight1480 from "@/assets/art/fight-1-480.avif";
import fight1720 from "@/assets/art/fight-1-720.avif";
import fight2320 from "@/assets/art/fight-2-320.avif";
import fight2480 from "@/assets/art/fight-2-480.avif";
import fight2720 from "@/assets/art/fight-2-720.avif";
import fight3320 from "@/assets/art/fight-3-320.avif";
import fight3480 from "@/assets/art/fight-3-480.avif";
import fight3720 from "@/assets/art/fight-3-720.avif";
import type { StaticImageData } from "next/image";

/**
 * Artwork — stills rendered from the site's own five 3D objects
 * (src/components/three/forms.ts), three views of each, transparent.
 *
 * They put the same gold objects on pages and cards where running WebGL would
 * be waste: a card costs one ~20KB image instead of three.js. Always
 * decorative — the words beside them carry the meaning.
 */

export type ArtForm = "focus" | "fire" | "flow" | "forge" | "fight";
export type ArtVariant = 0 | 1 | 2;

const srcSet = (...v: StaticImageData[]) => v.map((i) => `${i.src} ${i.width}w`).join(", ");

const pic = (s: StaticImageData, l: StaticImageData, ...avif: StaticImageData[]) => ({
  src: l.src,
  srcSet: srcSet(s, l),
  /** Under half the bytes, for browsers that take it. scripts/generate-avif.mjs */
  avif: srcSet(...avif),
});

export const ART: Record<ArtForm, ReturnType<typeof pic>[]> = {
  focus: [
    pic(focus1s, focus1l, focus1320, focus1480, focus1720),
    pic(focus2s, focus2l, focus2320, focus2480, focus2720),
    pic(focus3s, focus3l, focus3320, focus3480, focus3720),
  ],
  fire: [
    pic(fire1s, fire1l, fire1320, fire1480, fire1720),
    pic(fire2s, fire2l, fire2320, fire2480, fire2720),
    pic(fire3s, fire3l, fire3320, fire3480, fire3720),
  ],
  flow: [
    pic(flow1s, flow1l, flow1320, flow1480, flow1720),
    pic(flow2s, flow2l, flow2320, flow2480, flow2720),
    pic(flow3s, flow3l, flow3320, flow3480, flow3720),
  ],
  forge: [
    pic(forge1s, forge1l, forge1320, forge1480, forge1720),
    pic(forge2s, forge2l, forge2320, forge2480, forge2720),
    pic(forge3s, forge3l, forge3320, forge3480, forge3720),
  ],
  fight: [
    pic(fight1s, fight1l, fight1320, fight1480, fight1720),
    pic(fight2s, fight2l, fight2320, fight2480, fight2720),
    pic(fight3s, fight3l, fight3320, fight3480, fight3720),
  ],
};

export const ART_FORMS: ArtForm[] = ["focus", "fire", "flow", "forge", "fight"];

/** One character per form, for the outlined watermark behind the object. */
export const ART_KANJI: Record<ArtForm, string> = {
  focus: "集",
  fire: "気",
  flow: "流",
  forge: "鍛",
  fight: "闘",
};

/** Which form stands for each program, chosen from its focus line. */
export const PROGRAM_FORM: Record<string, ArtForm> = {
  "1-day-athlete-mindset-workshop": "fight",
  "3-day-warrior-mind-workshop": "focus",
  "7-day-athlete-mindset-challenge": "forge",
  "21-day-warrior-mind-transformation": "fire",
  "personal-coaching": "flow",
  "school-academy-workshop": "forge",
};

const RULES: [RegExp, ArtForm][] = [
  [/focus|attention|concentrat|distract/, "focus"],
  [/fire|motivat|confiden/, "fire"],
  [/flow|calm|breath|visuali/, "flow"],
  [/forge|disciplin|habit|routine|wushu|kung-fu/, "forge"],
  [/fight|pressure|anxiety|nerves|comeback|competition/, "fight"],
];

export interface ArtPick {
  form: ArtForm;
  variant: ArtVariant;
}

/**
 * Artwork for each article, given the whole list in display order: the form
 * its own slug talks about, otherwise one the previous two do not use. Views
 * rotate per form, so neighbours never show the same picture.
 */
export function assignArt(slugs: string[]): Map<string, ArtPick> {
  const out = new Map<string, ArtPick>();
  const used: Partial<Record<ArtForm, number>> = {};
  const recent: ArtForm[] = [];
  for (const slug of slugs) {
    const form =
      RULES.find(([re]) => re.test(slug))?.[1] ??
      ART_FORMS.filter((f) => !recent.slice(-2).includes(f)).sort(
        (a, b) => (used[a] ?? 0) - (used[b] ?? 0)
      )[0];
    const n = used[form] ?? 0;
    used[form] = n + 1;
    recent.push(form);
    out.set(slug, { form, variant: (n % 3) as ArtVariant });
  }
  return out;
}
