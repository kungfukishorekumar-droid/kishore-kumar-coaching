import type * as THREE from "three";
import type { SceneFactory } from "./types";
import { dotTexture } from "./sprites";

/**
 * Rising embers behind the closing call to action: a single `Points` draw
 * call with no lights and no meshes, so its GPU cost is close to nothing.
 */

const GOLD_PALE = 0xf0cf85;
const GOLD = 0xe0a93c;
const EMBER = 0xf4c430;
const ELECTRIC = 0x5b9dff;

/** Box–Muller: a normally distributed value, for natural-looking scatter. */
function gauss() {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/* ── Closing CTA: rising embers ────────────────────────────────────────────── */

/**
 * Sparks rising through depth, swaying as they go, fading in at the bottom and
 * out at the top. The last beat of the page, so it is warm (gold → ember) where
 * the hero is cool.
 *
 * Fading is done through vertex colour, not opacity: PointsMaterial has one
 * opacity for the whole cloud, but under additive blending a particle drawn in
 * black adds nothing — so dimming its colour toward black is a per-particle
 * fade for free.
 */
export const risingEmbers: SceneFactory = ({ THREE, scene, camera, quality }) => {
  const high = quality === "high";
  const sprite = dotTexture(THREE);

  const count = high ? 460 : 180;
  const W = 8;
  const H = 4.6;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const baseX = new Float32Array(count);
  const speed = new Float32Array(count);
  const phase = new Float32Array(count);
  const tint = new Float32Array(count * 3);
  const gold = new THREE.Color(GOLD);
  const ember = new THREE.Color(EMBER);
  const pale = new THREE.Color(GOLD_PALE);
  const c = new THREE.Color();

  function respawn(i: number, anywhere: boolean) {
    baseX[i] = (Math.random() * 2 - 1) * W;
    pos[i * 3 + 1] = anywhere ? (Math.random() * 2 - 1) * H : -H - Math.random() * 0.6;
    pos[i * 3 + 2] = -3.5 + Math.random() * 5.5;
    speed[i] = 0.28 + Math.random() * 0.55;
    phase[i] = Math.random() * Math.PI * 2;
    const roll = Math.random();
    c.copy(roll < 0.5 ? gold : roll < 0.85 ? ember : pale);
    tint[i * 3] = c.r;
    tint[i * 3 + 1] = c.g;
    tint[i * 3 + 2] = c.b;
  }
  for (let i = 0; i < count; i++) respawn(i, true);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({
    size: high ? 0.11 : 0.13,
    map: sprite,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);
  camera.position.set(0, 0, 8);

  let driftX = 0;

  return {
    pointer(x) {
      driftX = x * 0.5;
    },
    frame(t, dt) {
      const pa = geo.attributes.position as THREE.BufferAttribute;
      const ca = geo.attributes.color as THREE.BufferAttribute;
      for (let i = 0; i < count; i++) {
        let y = pos[i * 3 + 1] + speed[i] * dt;
        if (y > H) {
          respawn(i, false);
          y = pos[i * 3 + 1];
        }
        pos[i * 3 + 1] = y;
        pos[i * 3] = baseX[i] + Math.sin(t * 0.7 + phase[i]) * 0.35;

        // 0 at both edges, 1 through the middle band.
        const n = (y + H) / (2 * H);
        const fade = Math.min(1, n * 4) * Math.min(1, (1 - n) * 2.5);
        // Each spark flickers on its own phase.
        const flicker = 0.75 + Math.sin(t * 6 + phase[i] * 3) * 0.25;
        const b = Math.max(0, fade * flicker);
        col[i * 3] = tint[i * 3] * b;
        col[i * 3 + 1] = tint[i * 3 + 1] * b;
        col[i * 3 + 2] = tint[i * 3 + 2] * b;
      }
      pa.needsUpdate = true;
      ca.needsUpdate = true;
      points.position.x += (driftX - points.position.x) * Math.min(dt * 2, 1);
    },
    dispose() {
      scene.remove(points);
      geo.dispose();
      mat.dispose();
      sprite.dispose();
    },
  };
};
