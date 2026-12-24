import { execSync } from "node:child_process";
import { describe, expect, it } from "vitest";

describe("fonts", () => {
  // Google can serve two different versions within one build. The HTML and CSS
  // then disagree on the font's class name and body text falls back to Times.
  it("are bundled in the repo, never fetched from Google at build time", () => {
    const users = execSync(`grep -rlE "from .next/font/google" src --include=*.ts --include=*.tsx || true`).toString().trim();
    expect(users).toBe("");
  });
});
