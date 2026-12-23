import type * as THREE from "three";
import type { Quality, SceneFactory, ThreeModule } from "./types";
import { dotTexture } from "./sprites";

/**
 * The Five Forms — one sculpted object for each pillar of the Warrior Mind
 * Method, and the scenes that show them.
 *
 * Each object ACTS OUT its pillar rather than decorating it:
 *   focus  loose gyroscope rings swing into line on a single point
 *   fire   five tongues wound around a hot core, climbing as they turn
 *   flow   a silk sash that never stops and never kinks
 *   forge  a jian (the straight sword of Wushu) that arrives hot and cools
 *   fight  an armoured sphere that shatters under pressure and comes back
 *
 * All of it is geometry written here. No model files means no loader, no
 * decoder, no new host in the CSP and nothing to download beyond three.js.
 *
 * Every form takes `d`, its position in the story: about -0.5 as it arrives,
 * 0 at the centre of its panel, +0.5 as it leaves. The scroll drives `d`;
 * time only adds breathing.
 */

export type FormName = "focus" | "fire" | "flow" | "forge" | "fight";
export const FORM_ORDER: FormName[] = ["focus", "fire", "flow", "forge", "fight"];

const GOLD = 0xe2ab48;
const GOLD_LIGHT = 0xf3d38a;
const BLUE = 0x3b82f6;
const HOT = 0xff7a1a;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (a: number, b: number, x: number) => {
  const k = clamp01((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
/** Deterministic pseudo-random, so the objects are identical on every visit. */
const rand = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

type Form = {
  group: THREE.Group;
  update: (t: number, d: number) => void;
};

type Kit = {
  THREE: ThreeModule;
  high: boolean;
  geo: <T extends THREE.BufferGeometry>(g: T) => T;
  mat: <T extends THREE.Material>(m: T) => T;
  tex: <T extends THREE.Texture>(t: T) => T;
  gold: THREE.MeshStandardMaterial;
  darkGold: THREE.MeshStandardMaterial;
  dot: THREE.Texture;
  dispose: () => void;
};

/**
 * A photographic light set, baked into a reflection map.
 *
 * Polished metal is nothing but reflection: with an empty scene around it,
 * gold renders black. So the objects sit inside a dark room with a warm
 * overhead softbox, a warm strip on one side and a cool one on the other —
 * the long highlights those strips leave are what read as "metal".
 */
function studio(THREE: ThreeModule, renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  const box = new THREE.BoxGeometry(1, 1, 1);
  const mats: THREE.Material[] = [];
  const panel = (
    color: number,
    power: number,
    size: [number, number, number],
    at: [number, number, number]
  ) => {
    const m = new THREE.MeshBasicMaterial({ color });
    m.color.multiplyScalar(power);
    mats.push(m);
    const mesh = new THREE.Mesh(box, m);
    mesh.scale.set(...size);
    mesh.position.set(...at);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  const shell = new THREE.MeshBasicMaterial({ color: 0x3a2c17, side: THREE.BackSide });
  mats.push(shell);
  const walls = new THREE.Mesh(box, shell);
  walls.scale.setScalar(24);
  room.add(walls);

  panel(0xffe2b0, 9, [7, 4, 0.1], [0, 8, 2]); // overhead softbox
  panel(0xffd591, 12, [0.9, 9, 0.1], [7, 1, 4]); // warm strip, camera right
  panel(0x6fa6ff, 5, [0.7, 8, 0.1], [-8, 0, 2]); // cool strip, camera left
  panel(0xffe3b0, 4, [9, 2.4, 0.1], [-1, 4, 8]); // broad fill from behind the camera
  panel(0xe0a24a, 2.2, [9, 3, 0.1], [2, -4, 8]); // and a warm one below it
  panel(0xc98a2e, 4, [8, 1, 0.1], [0, -7, 3]); // bounce off the floor
  panel(0xffffff, 6, [0.5, 6, 0.1], [4, 2, -8]); // rim

  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.03);
  pmrem.dispose();
  box.dispose();
  mats.forEach((m) => m.dispose());
  return target;
}

function makeKit(THREE: ThreeModule, quality: Quality): Kit {
  const bag: { dispose: () => void }[] = [];
  const keep = <T extends { dispose: () => void }>(x: T): T => {
    bag.push(x);
    return x;
  };
  return {
    THREE,
    high: quality === "high",
    geo: keep,
    mat: keep,
    tex: keep,
    gold: keep(new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.24 })),
    darkGold: keep(new THREE.MeshStandardMaterial({ color: 0xa87a34, metalness: 1, roughness: 0.38 })),
    dot: keep(dotTexture(THREE)),
    dispose: () => bag.forEach((b) => b.dispose()),
  };
}

// ── Focus ────────────────────────────────────────────────────────────────────
function focusForm(k: Kit): Form {
  const { THREE, geo, mat, high } = k;
  const group = new THREE.Group();
  const seg = high ? 128 : 72;

  // A flat, bevelled band. Lathed around Y, then turned to face the camera.
  const band = (r: number, w: number, h: number) => {
    const b = 0.018;
    const pts = [
      [r - w, -h + b], [r - w + b, -h], [r + w - b, -h], [r + w, -h + b],
      [r + w, h - b], [r + w - b, h], [r - w + b, h], [r - w, h - b], [r - w, -h + b],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const g = geo(new THREE.LatheGeometry(pts, seg));
    g.rotateX(Math.PI / 2);
    return g;
  };

  const specs = [
    { r: 1.62, w: 0.075, h: 0.1, tilt: [1.15, 0.5], spin: 0.1 },
    { r: 1.24, w: 0.055, h: 0.08, tilt: [-0.7, 1.25], spin: -0.16 },
    { r: 0.9, w: 0.045, h: 0.07, tilt: [1.35, -0.9], spin: 0.24 },
  ];
  const rings = specs.map((s, i) => {
    const holder = new THREE.Group();
    const spinner = new THREE.Group();
    spinner.add(new THREE.Mesh(band(s.r, s.w, s.h), i === 1 ? k.darkGold : k.gold));

    // Sight marks: fine ticks around the outer ring, four pointers on the inner.
    const n = i === 0 ? 48 : 4;
    if (i !== 1) {
      const g = i === 0
        ? geo(new THREE.BoxGeometry(0.014, 0.09, 0.03))
        : geo(new THREE.ConeGeometry(0.05, 0.24, 4));
      const marks = new THREE.InstancedMesh(g, i === 0 ? k.darkGold : k.gold, n);
      const o = new THREE.Object3D();
      for (let j = 0; j < n; j++) {
        const a = (j / n) * Math.PI * 2;
        const r = i === 0 ? s.r - s.w - 0.07 : s.r - s.w - 0.13;
        o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
        o.rotation.set(0, 0, a + Math.PI / 2);
        o.scale.setScalar(i === 0 && j % 12 === 0 ? 1.7 : 1);
        o.updateMatrix();
        marks.setMatrixAt(j, o.matrix);
      }
      spinner.add(marks);
    }
    holder.add(spinner);
    group.add(holder);
    return { holder, spinner, ...s };
  });

  const iris = new THREE.Mesh(
    geo(new THREE.SphereGeometry(0.36, 40, 32)),
    mat(new THREE.MeshPhysicalMaterial({
      color: 0x1d4fc4, metalness: 0.1, roughness: 0.08, clearcoat: 1,
      emissive: BLUE, emissiveIntensity: 0.7,
    }))
  );
  const halo = new THREE.Sprite(
    mat(new THREE.SpriteMaterial({ map: k.dot, color: BLUE, transparent: true, opacity: 0.5, depthWrite: false }))
  );
  halo.scale.setScalar(2);
  halo.position.z = -0.2;
  group.add(iris, halo);

  return {
    group,
    update(t, d) {
      // Attention settling: scattered on arrival, one line of sight at centre.
      const scatter = 1 - smooth(-0.44, -0.08, d) + smooth(0.26, 0.6, d) * 0.6;
      rings.forEach(({ holder, spinner, tilt, spin }, i) => {
        const sway = Math.sin(t * 0.7 + i * 2) * 0.035;
        holder.rotation.x = tilt[0] * scatter + sway;
        holder.rotation.y = tilt[1] * scatter + sway;
        spinner.rotation.z = t * spin;
      });
      group.rotation.set(0.12, -0.42 + d * 0.5, 0);
      const lock = 1 - clamp01(scatter);
      iris.scale.setScalar(0.72 + lock * 0.28 + Math.sin(t * 1.6) * 0.015);
      halo.material.opacity = 0.2 + lock * 0.4;
    },
  };
}

// ── Rising sparks, shared by Fire and Forge ─────────────────────────────────
function sparks(k: Kit, count: number, radius: number, height: number) {
  const { THREE, geo, mat } = k;
  const pos = new Float32Array(count * 3);
  const g = geo(new THREE.BufferGeometry());
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = mat(new THREE.PointsMaterial({
    color: 0xffb155, map: k.dot, size: 0.075, transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  const points = new THREE.Points(g, m);
  points.frustumCulled = false;
  return {
    points,
    set(t: number, opacity: number) {
      m.opacity = opacity;
      points.visible = opacity > 0.01;
      if (!points.visible) return;
      for (let i = 0; i < count; i++) {
        const life = (rand(i) + t * (0.12 + rand(i + 50) * 0.2)) % 1;
        const a = rand(i + 99) * 6.283 + life * 3;
        const r = radius * (0.25 + rand(i + 7) * 0.75) * (1 - life * 0.45);
        pos[i * 3] = Math.cos(a) * r;
        pos[i * 3 + 1] = -height / 2 + life * height;
        pos[i * 3 + 2] = Math.sin(a) * r;
      }
      g.attributes.position.needsUpdate = true;
    },
  };
}

// ── Fire ─────────────────────────────────────────────────────────────────────
function fireForm(k: Kit): Form {
  const { THREE, geo, mat, high } = k;
  const group = new THREE.Group();
  const flame = new THREE.Group();
  group.add(flame);

  // One tongue of flame: a tube along a rising spiral, swollen low and drawn
  // to a point. The tube is built at radius 1 and each ring then scaled.
  const tongue = (index: number, reach: number, spread: number, girth: number) => {
    const a0 = (index / 5) * Math.PI * 2;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 14; i++) {
      const v = i / 14;
      const a = a0 + v * 2.5;
      const r = spread * Math.sin(Math.PI * Math.pow(v, 0.62)) * (1 - v * 0.25) + 0.02;
      pts.push(new THREE.Vector3(Math.cos(a) * r, -1.5 + reach * v, Math.sin(a) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const along = high ? 72 : 44;
    const around = high ? 18 : 12;
    const g = geo(new THREE.TubeGeometry(curve, along, 1, around, false));
    const p = g.attributes.position;
    const c = new THREE.Vector3();
    const q = new THREE.Vector3();
    for (let i = 0; i <= along; i++) {
      const v = i / along;
      curve.getPointAt(v, c);
      const s = girth * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + v * 0.9)), 0.85) * (1 - v * 0.35) + 0.002;
      for (let j = 0; j <= around; j++) {
        const id = i * (around + 1) + j;
        q.fromBufferAttribute(p, id).sub(c).multiplyScalar(s).add(c);
        p.setXYZ(id, q.x, q.y, q.z);
      }
    }
    return g;
  };

  const skin = mat(new THREE.MeshStandardMaterial({
    color: 0xeaa53a, metalness: 1, roughness: 0.2, emissive: HOT, emissiveIntensity: 0.12,
  }));
  const reach = [3.3, 2.5, 3.0, 2.3, 2.8];
  for (let i = 0; i < 5; i++) flame.add(new THREE.Mesh(tongue(i, reach[i], 0.72, 0.31), skin));

  const heart = new THREE.Mesh(
    geo(new THREE.SphereGeometry(0.42, 24, 20)),
    mat(new THREE.MeshBasicMaterial({ color: 0xffc46b }))
  );
  heart.scale.set(0.9, 1.9, 0.9);
  heart.position.y = -0.55;
  const glow = new THREE.Sprite(
    mat(new THREE.SpriteMaterial({ map: k.dot, color: HOT, transparent: true, opacity: 0.5, depthWrite: false }))
  );
  glow.scale.set(4.4, 5.4, 1);
  glow.position.set(0, -0.3, -0.9);
  const light = new THREE.PointLight(HOT, 22, 5, 2);
  light.position.y = -0.5;
  flame.add(heart, light);
  const embers = sparks(k, high ? 150 : 70, 1.3, 4.6);
  group.add(glow, embers.points);

  return {
    group,
    update(t, d) {
      // The tongues are wound, so turning them makes the flutes climb.
      flame.rotation.y = -t * 0.55 - d * 3.2;
      const breathe = 1 + Math.sin(t * 3.1) * 0.012 + Math.sin(t * 5.3) * 0.008;
      const up = smooth(-0.55, -0.1, d);
      flame.scale.set(0.92 + up * 0.08, (0.72 + up * 0.28) * breathe, 0.92 + up * 0.08);
      light.intensity = 20 + Math.sin(t * 9) * 3 + Math.sin(t * 13.7) * 2;
      glow.material.opacity = 0.36 + Math.sin(t * 4.2) * 0.05;
      embers.set(t, 0.9);
      group.rotation.z = -0.06;
    },
  };
}

// ── Flow ─────────────────────────────────────────────────────────────────────
function flowForm(k: Kit): Form {
  const { THREE, geo, mat, high } = k;
  const group = new THREE.Group();
  const N = high ? 220 : 130;
  const M = 7;
  const pos = new Float32Array(N * M * 3);
  const index: number[] = [];
  // Wrapped in the long direction: a closed loop with no seam to light badly.
  for (let i = 0; i < N; i++) {
    const n = (i + 1) % N;
    for (let j = 0; j < M - 1; j++) {
      index.push(i * M + j, n * M + j, i * M + j + 1, n * M + j, n * M + j + 1, i * M + j + 1);
    }
  }
  const g = geo(new THREE.BufferGeometry());
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setIndex(index);
  const silk = { metalness: 0.72, roughness: 0.34 };
  const front = new THREE.Mesh(g, mat(new THREE.MeshStandardMaterial({ ...silk, color: GOLD, side: THREE.FrontSide })));
  const back = new THREE.Mesh(
    g,
    mat(new THREE.MeshStandardMaterial({ ...silk, color: 0x2f6fe0, side: THREE.BackSide, emissive: 0x0b2a6b, emissiveIntensity: 0.25 }))
  );
  front.frustumCulled = back.frustumCulled = false;
  group.add(front, back);

  return {
    group,
    update(t, d) {
      const open = 0.72 + smooth(-0.55, -0.05, d) * 0.28;
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        // A slow figure-eight, with a ripple travelling along the cloth.
        const ripple = Math.sin(a * 7 - t * 2.1) * 0.07;
        const cx = 1.62 * Math.sin(a) * open;
        const cy = 0.98 * Math.sin(2 * a + 0.35) + 0.16 * Math.sin(3 * a + t * 0.8) + ripple;
        const cz = 0.85 * Math.cos(a) + 0.24 * Math.sin(2 * a + t * 0.6);
        // The cloth turns over once per lap, so both faces show.
        const f = a + Math.sin(a * 2 + t * 0.5) * 0.5 + 0.6;
        const wx = Math.sin(a * 2 + t * 0.4) * 0.35;
        const wy = Math.cos(f);
        const wz = Math.sin(f);
        const len = Math.hypot(wx, wy, wz);
        const width = 0.36 + 0.08 * Math.sin(a * 3 - t * 0.9);
        for (let j = 0; j < M; j++) {
          const s = (j / (M - 1)) * 2 - 1;
          const id = (i * M + j) * 3;
          const curl = (s * s - 0.4) * 0.09;
          pos[id] = cx + (wx / len) * s * width;
          pos[id + 1] = cy + (wy / len) * s * width - (wz / len) * curl;
          pos[id + 2] = cz + (wz / len) * s * width + (wy / len) * curl;
        }
      }
      g.attributes.position.needsUpdate = true;
      g.computeVertexNormals();
      group.rotation.set(0.1, Math.sin(t * 0.25) * 0.22 + d * 0.9, -0.12);
    },
  };
}

// ── Forge ────────────────────────────────────────────────────────────────────
function forgeForm(k: Kit): Form {
  const { THREE, geo, mat, tex, high } = k;
  const group = new THREE.Group();
  const sword = new THREE.Group();
  group.add(sword);

  // Blade: a flattened diamond in section, with a raised spine. Written out
  // face by face so every facet keeps a hard, light-catching edge.
  const L = 3.0;
  const stations = [
    { y: 0, w: 0.17, h: 0.045 },
    { y: L * 0.55, w: 0.15, h: 0.04 },
    { y: L * 0.9, w: 0.125, h: 0.032 },
    { y: L, w: 0.001, h: 0.001 },
  ];
  const verts: number[] = [];
  const uvs: number[] = [];
  const corner = (s: (typeof stations)[number], i: number): [number, number, number] =>
    [[s.w, 0], [0, s.h], [-s.w, 0], [0, -s.h]].map(([x, z]) => [x, s.y, z] as [number, number, number])[i % 4];
  for (let s = 0; s < stations.length - 1; s++) {
    for (let i = 0; i < 4; i++) {
      const [a, b, c, e] = [corner(stations[s], i), corner(stations[s], i + 1), corner(stations[s + 1], i), corner(stations[s + 1], i + 1)];
      for (const v of [a, c, b, b, c, e]) {
        verts.push(...v);
        uvs.push(0.5, v[1] / L);
      }
    }
  }
  const bladeGeo = geo(new THREE.BufferGeometry());
  bladeGeo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  bladeGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  bladeGeo.computeVertexNormals();

  // Heat runs from the tip toward the guard.
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, "#fff0c0");
  grad.addColorStop(0.35, "#ff9a3c");
  grad.addColorStop(0.8, "#a02a08");
  grad.addColorStop(1, "#200400");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1, 128);
  const heatMap = tex(new THREE.CanvasTexture(c));
  heatMap.colorSpace = THREE.SRGBColorSpace;
  const steel = mat(new THREE.MeshStandardMaterial({
    color: 0xa9c4f2, metalness: 1, roughness: 0.16, side: THREE.DoubleSide,
    emissive: 0xffffff, emissiveMap: heatMap, emissiveIntensity: 0,
  }));
  const blade = new THREE.Mesh(bladeGeo, steel);
  blade.position.y = 0.1;
  sword.add(blade);

  // Guard: swept wings, the shape that says "jian" rather than "sword".
  const wing = new THREE.Shape();
  wing.moveTo(0, -0.11);
  wing.bezierCurveTo(0.2, -0.11, 0.36, -0.04, 0.5, 0.17);
  wing.bezierCurveTo(0.36, 0.13, 0.24, 0.1, 0.19, 0.16);
  wing.lineTo(-0.19, 0.16);
  wing.bezierCurveTo(-0.24, 0.1, -0.36, 0.13, -0.5, 0.17);
  wing.bezierCurveTo(-0.36, -0.04, -0.2, -0.11, 0, -0.11);
  const guard = geo(new THREE.ExtrudeGeometry(wing, {
    depth: 0.12, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 3, curveSegments: 16,
  }));
  guard.translate(0, 0, -0.06);
  sword.add(new THREE.Mesh(guard, k.gold));

  const grip = new THREE.Mesh(
    geo(new THREE.CylinderGeometry(0.075, 0.085, 0.78, 20)),
    mat(new THREE.MeshStandardMaterial({ color: 0x14161d, roughness: 0.62, metalness: 0.25 }))
  );
  grip.position.y = -0.5;
  sword.add(grip);
  const wrapGeo = geo(new THREE.TorusGeometry(0.083, 0.012, 8, 28));
  for (let i = 0; i < 9; i++) {
    const w = new THREE.Mesh(wrapGeo, k.gold);
    w.rotation.x = Math.PI / 2;
    w.position.y = -0.18 - i * 0.08;
    sword.add(w);
  }
  const pommelGeo = geo(new THREE.LatheGeometry(
    [[0, -0.16], [0.07, -0.15], [0.14, -0.06], [0.15, 0.02], [0.1, 0.09], [0.07, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)), 32
  ));
  const pommel = new THREE.Mesh(pommelGeo, k.gold);
  pommel.position.y = -0.98;
  sword.add(pommel);

  // Tassel: hung from the pommel but outside the sword's tilt, so it falls
  // straight down as a real one would.
  const tassel = new THREE.Group();
  const threads = high ? 26 : 16;
  const threadGeo = geo(new THREE.CylinderGeometry(0.008, 0.011, 0.72, 5));
  threadGeo.translate(0, -0.36, 0);
  const cord = mat(new THREE.MeshStandardMaterial({ color: 0x3f82f5, roughness: 0.55, metalness: 0.2, emissive: 0x12327a, emissiveIntensity: 0.6 }));
  for (let i = 0; i < threads; i++) {
    const s = new THREE.Mesh(threadGeo, cord);
    const a = rand(i) * 6.283;
    const r = Math.sqrt(rand(i + 31)) * 0.13;
    s.rotation.set(Math.sin(a) * r, 0, Math.cos(a) * r);
    s.position.set(Math.cos(a) * r * 0.25, -0.16, Math.sin(a) * r * 0.25);
    tassel.add(s);
  }
  const knot = new THREE.Mesh(geo(new THREE.SphereGeometry(0.06, 16, 12)), k.gold);
  knot.position.y = -0.13;
  tassel.add(knot);
  group.add(tassel);

  const light = new THREE.PointLight(HOT, 0, 6, 2);
  light.position.set(0.3, 1.2, 0.7);
  const hiss = sparks(k, high ? 90 : 40, 0.8, 4.2);
  group.add(light, hiss.points);
  const end = new THREE.Vector3();

  return {
    group,
    update(t, d) {
      const heat = 1 - smooth(-0.3, 0.06, d);
      steel.emissiveIntensity = heat * 1.5;
      light.intensity = heat * 26;
      hiss.set(t, heat * 0.9);
      // Turns slowly about its own length: the light runs along the facets.
      sword.rotation.set(0.12, 0, -0.42, "ZXY");
      sword.rotation.y = 0.55 + Math.sin(t * 0.5) * 0.5 + d * 2.2;
      sword.position.set(-0.45, -0.85, 0);
      sword.updateMatrix();
      end.set(0, -1.1, 0).applyMatrix4(sword.matrix);
      tassel.position.copy(end);
      tassel.rotation.set(Math.sin(t * 1.1) * 0.07, 0, Math.sin(t * 0.9) * 0.1 + d * 0.5);
    },
  };
}

// ── Fight ────────────────────────────────────────────────────────────────────
function fightForm(k: Kit): Form {
  const { THREE, geo, mat } = k;
  const group = new THREE.Group();
  const src = new THREE.IcosahedronGeometry(1.42, 1); // already one vertex set per face
  const sp = src.attributes.position;
  const faces = sp.count / 3;
  const T = 24; // vertices per plate: two caps and three walls

  // Each face of the sphere becomes a separate plate of armour with thickness.
  const base = new Float32Array(faces * T * 3);
  const centre: THREE.Vector3[] = [];
  const axis: THREE.Vector3[] = [];
  for (let f = 0; f < faces; f++) {
    const v = [0, 1, 2].map((i) => new THREE.Vector3().fromBufferAttribute(sp, f * 3 + i));
    const mid = v[0].clone().add(v[1]).add(v[2]).divideScalar(3);
    const outer = v.map((p) => p.clone().sub(mid).multiplyScalar(0.93));
    const n = mid.clone().normalize();
    const inner = outer.map((p) => p.clone().multiplyScalar(0.8).addScaledVector(n, -0.17));
    const tris = [
      outer[0], outer[1], outer[2], inner[2], inner[1], inner[0],
      ...[0, 1, 2].flatMap((i) => {
        const j = (i + 1) % 3;
        return [outer[i], inner[i], outer[j], outer[j], inner[i], inner[j]];
      }),
    ];
    tris.forEach((p, i) => p.toArray(base, (f * T + i) * 3));
    centre.push(mid);
    axis.push(new THREE.Vector3(rand(f) - 0.5, rand(f + 20) - 0.5, rand(f + 40) - 0.5).normalize());
  }
  src.dispose();

  const g = geo(new THREE.BufferGeometry());
  const pos = new Float32Array(base.length);
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const armour = new THREE.Mesh(
    g,
    mat(new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.27, flatShading: true }))
  );
  armour.frustumCulled = false;

  const core = new THREE.Mesh(
    geo(new THREE.IcosahedronGeometry(0.78, 3)),
    mat(new THREE.MeshStandardMaterial({ color: 0x5b9dff, emissive: BLUE, emissiveIntensity: 1.6, roughness: 0.3 }))
  );
  const halo = new THREE.Sprite(
    mat(new THREE.SpriteMaterial({ map: k.dot, color: BLUE, transparent: true, opacity: 0.6, depthWrite: false }))
  );
  const light = new THREE.PointLight(0x6aa5ff, 20, 6, 2);
  group.add(armour, core, halo, light);

  const v = new THREE.Vector3();
  const q = new THREE.Quaternion();
  let last = -1;

  return {
    group,
    update(t, d) {
      // Whole → pressure tears it open → it comes back, with a slight clench
      // past closed, like a fist.
      const burst = smooth(-0.46, -0.27, d) * (1 - smooth(-0.24, -0.04, d));
      const clench = Math.sin(clamp01((d + 0.06) / 0.14) * Math.PI) * 0.035;
      const amount = Math.max(0, burst) - clench + 0.03 * (1 + Math.sin(t * 1.8));
      if (Math.abs(amount - last) > 1e-4) {
        last = amount;
        for (let f = 0; f < faces; f++) {
          const push = 1 + amount * (0.3 + rand(f + 3) * 0.55);
          q.setFromAxisAngle(axis[f], Math.max(0, amount) * (0.6 + rand(f + 9) * 1.8));
          for (let i = 0; i < T; i++) {
            const id = (f * T + i) * 3;
            v.fromArray(base, id).applyQuaternion(q).addScaledVector(centre[f], push);
            v.toArray(pos, id);
          }
        }
        g.attributes.position.needsUpdate = true;
      }
      light.intensity = 14 + burst * 50;
      halo.material.opacity = 0.25 + burst * 0.55;
      halo.scale.setScalar(3.2 + burst * 2.4);
      core.scale.setScalar(1 - burst * 0.25 + Math.sin(t * 2.4) * 0.02);
      group.rotation.set(0.25 + d * 0.5, t * 0.16 + d * 1.6, 0.1);
    },
  };
}

const BUILD: Record<FormName, (k: Kit) => Form> = {
  focus: focusForm,
  fire: fireForm,
  flow: flowForm,
  forge: forgeForm,
  fight: fightForm,
};

/** What every scene shares: tone, reflections and one shaping light. */
function dress({ THREE, scene, renderer }: Parameters<SceneFactory>[0]) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const env = studio(THREE, renderer);
  scene.environment = env.texture;
  const key = new THREE.DirectionalLight(0xffe6bd, 1.6);
  key.position.set(3, 4, 5);
  scene.add(key);
  return () => {
    scene.environment = null;
    scene.remove(key);
    env.dispose();
  };
}

/**
 * All five, told by the scroll.
 *
 * `progress` runs 0…5: form i is centred at i + 0.5. Each object holds still
 * around its own centre, then travels up and out with the page while the next
 * rises from below, so the objects feel like part of the document rather than
 * a slideshow playing behind it.
 */
export function fiveForms(progress: () => number): SceneFactory {
  return (args) => {
    const { THREE, scene, camera, quality, renderer } = args;
    const undress = dress(args);
    const kit = makeKit(THREE, quality);
    const stage = new THREE.Group();
    scene.add(stage);
    const forms = FORM_ORDER.map((n) => {
      const f = BUILD[n](kit);
      const holder = new THREE.Group();
      holder.add(f.group);
      stage.add(holder);
      const lights: THREE.PointLight[] = [];
      const solids: THREE.Object3D[] = [];
      holder.traverse((o) => {
        if ((o as THREE.PointLight).isPointLight) lights.push(o as THREE.PointLight);
        else solids.push(o);
      });
      return { ...f, holder, lights, solids, shown: true };
    });

    // Fine dust for scale; it slips past more slowly than the objects.
    const count = kit.high ? 260 : 110;
    const dust = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      dust[i * 3] = (rand(i) - 0.5) * 16;
      dust[i * 3 + 1] = (rand(i + 500) - 0.5) * 22;
      dust[i * 3 + 2] = (rand(i + 900) - 0.5) * 8 - 2;
    }
    const dustGeo = kit.geo(new THREE.BufferGeometry());
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
    const motes = new THREE.Points(dustGeo, kit.mat(new THREE.PointsMaterial({
      color: GOLD_LIGHT, map: kit.dot, size: 0.045, transparent: true, opacity: 0.4, depthWrite: false,
    })));
    scene.add(motes);

    // Build every shader now, while the stage is still off screen, instead of
    // stalling the scroll the first time each object appears.
    renderer.compile(scene, camera);

    let p = progress();
    let viewH = 6;
    let lift = 0;

    return {
      pointer(x, y) {
        stage.rotation.y = x * 0.16;
        stage.rotation.x = y * 0.09;
      },
      resize(width, height) {
        const aspect = width / Math.max(height, 1);
        const wide = width >= 1024;
        // Phone: object above, words below. Computer: words left, object right.
        const z = wide ? 7.6 : 7.6 * Math.max(1, 0.86 / aspect);
        camera.position.set(0, 0, z);
        viewH = 2 * Math.tan((camera.fov * Math.PI) / 360) * z;
        lift = wide ? 0 : viewH * 0.17;
        stage.position.x = wide ? Math.min((viewH * aspect) / 2 * 0.4, 2.15) : 0;
      },
      frame(t, dt) {
        // A touch of weight, without ever lagging far behind the finger.
        p += (progress() - p) * Math.min(dt * 9, 1);
        forms.forEach((f, i) => {
          const d = p - (i + 0.5);
          const near = Math.abs(d) < 0.86;
          // Hidden by layer, never by `visible`: that would take the form's
          // light out of the scene too, and a change in the number of lights
          // makes three.js rebuild every material — a visible hitch.
          if (near !== f.shown) {
            f.shown = near;
            f.solids.forEach((o) => o.layers.set(near ? 0 : 1));
          }
          if (!near) {
            f.lights.forEach((l) => (l.intensity = 0));
            return;
          }
          const away = Math.sign(d) * Math.max(0, Math.abs(d) - 0.24);
          f.holder.position.y = lift + away * viewH * 1.9;
          f.holder.rotation.z = away * -0.35;
          f.holder.scale.setScalar(1 - Math.min(0.3, Math.abs(away) * 0.5));
          f.update(t, Math.max(-0.62, Math.min(0.62, d)));
        });
        motes.position.y = (p - 2.5) * 1.1;
        motes.rotation.y = t * 0.01;
      },
      dispose() {
        scene.remove(stage, motes);
        undress();
        kit.dispose();
      },
    };
  };
}

/**
 * One form on its own, for program pages and the closing section. There is no
 * scroll story here, so it plays its arrival once and then rests.
 */
export function singleForm(
  name: FormName,
  opts: { distance?: number; tilt?: number; rest?: number } = {}
): SceneFactory {
  const { distance = 6.6, tilt = 0, rest = 0.2 } = opts;
  return (args) => {
    const { THREE, scene, camera, quality } = args;
    const undress = dress(args);
    const kit = makeKit(THREE, quality);
    const form = BUILD[name](kit);
    const root = new THREE.Group();
    root.rotation.z = tilt;
    root.add(form.group);
    scene.add(root);
    return {
      pointer(x, y) {
        root.rotation.y = x * 0.3;
        root.rotation.x = y * 0.16;
      },
      resize(width, height) {
        const aspect = width / Math.max(height, 1);
        camera.position.set(0, 0, distance * Math.max(1, 0.95 / aspect));
      },
      frame(t) {
        const d = -0.45 + (rest + 0.45) * smooth(0.2, 4.2, t);
        root.scale.setScalar(0.8 + 0.2 * smooth(0, 1.2, t));
        form.update(t, d);
      },
      dispose() {
        scene.remove(root);
        undress();
        kit.dispose();
      },
    };
  };
}
