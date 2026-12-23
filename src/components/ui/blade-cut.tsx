"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Page change, as a cut: the new page arrives covered in ink, a line of gold
 * slices across, and the two halves fall away. CSS does the motion
 * (.blade-cut in scenes.css); this only notices that the path changed.
 *
 * Never on the first page of a visit — that would hide the hero from the
 * visitor and from the LCP measurement.
 */
export function BladeCut() {
  const path = usePathname();
  const [seen, setSeen] = useState({ path, cuts: 0 });
  if (seen.path !== path) setSeen({ path, cuts: seen.cuts + 1 });
  if (!seen.cuts) return null;
  return (
    <div key={seen.cuts} aria-hidden className="blade-cut">
      <span />
      <span />
      <i />
    </div>
  );
}
