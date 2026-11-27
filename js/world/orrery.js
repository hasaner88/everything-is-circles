// The brass orrery: an engraved enamel base plate and a chain of brass arms, each riding
// on a glass ring. The tip of the last arm draws the curve
//     z(θ) = Σ r_k · e^{i (f_k θ + p_k)}
// mapped to the plate as x = Re z, −z(world) = Im z, so seen from above the
// plate reads like a math diagram (counter-clockwise = positive angle).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { makePlateTexture, makeBrushedRoughness } from './engraving-texture.js';

export const PLATE_R = 5.4;
const REACH = 4.15;          // the figure is scaled so its largest possible reach is this
const Y0 = 0.62;             // height of the first arm above the plate
const DY_MAX = 0.24;         // height step between stacked arms (smaller when there are many)
const STACK = 2.6;           // tallest the stack of arms may get
const CURVE_SAMPLES = 2048;  // one full period of the closed curve
const TAIL = 240;            // samples in the bright tail
const TAIL_SPAN = 0.14;      // tail length as a fraction of the period

const VERDIGRIS = new THREE.Color('#62A897');

export function createOrrery(renderer) {
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.85;
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xffe3b8, 1.7);
  key.position.set(5, 9, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc8e8, 0.5);
  rim.position.set(-6, 3, -7);
  scene.add(rim);

  const brushed = makeBrushedRoughness();
  const brass = new THREE.MeshStandardMaterial({ color: 0xc9a15a, metalness: 1, roughness: 1, roughnessMap: brushed });
  const darkBrass = new THREE.MeshStandardMaterial({ color: 0x8a6a35, metalness: 1, roughness: 0.55 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xe6e8e0, metalness: 0, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08,
    transparent: true, opacity: 0.5, depthWrite: false,
  });
  const glassPane = new THREE.MeshPhysicalMaterial({
    color: 0xcfe3e0, metalness: 0, roughness: 0.05, clearcoat: 1,
    transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide,
  });

  const root = new THREE.Group();
  scene.add(root);

  // ── base plate ──
  const plate = new THREE.Group();
  const side = new THREE.Mesh(new THREE.CylinderGeometry(PLATE_R, PLATE_R + 0.12, 0.3, 160, 1, true), brass);
  side.position.y = -0.15;
  const top = new THREE.Mesh(
    new THREE.CircleGeometry(PLATE_R, 160).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: makePlateTexture(renderer), metalness: 0.05, roughness: 0.62 }),
  );
  const lip = new THREE.Mesh(new THREE.TorusGeometry(PLATE_R, 0.05, 12, 200).rotateX(Math.PI / 2), brass);
  lip.position.y = 0.01;
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(PLATE_R + 0.12, 64).rotateX(Math.PI / 2), darkBrass);
  bottom.position.y = -0.3;
  plate.add(side, top, lip, bottom);
  root.add(plate);

  // ── central column ──
  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, Y0, 32), brass);
  column.position.y = Y0 / 2;
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.07, 48), brass);
  foot.position.y = 0.035;
  root.add(column, foot);

  // ── arms (rebuilt by setTerms) ──
  const armsGroup = new THREE.Group();
  root.add(armsGroup);
  let arms = [];
  let terms = [];
  let scale = 1;

  const barGeo = new THREE.BoxGeometry(1, 0.07, 0.15).translate(0.5, 0, 0);
  const bossGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.11, 32);
  let pinGeo = null;
  let DY = DY_MAX;

  const bead = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 24, 16),
    new THREE.MeshStandardMaterial({ color: 0x62a897, emissive: VERDIGRIS, emissiveIntensity: 0.9, roughness: 0.4 }),
  );
  root.add(bead);

  // ── trace: the whole closed curve (faint, drawn in as the tip travels) + a bright tail ──
  const fullGeo = new LineGeometry();
  const fullMat = new LineMaterial({
    color: 0x62a897, linewidth: 1.6, transparent: true, opacity: 0.5,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const fullLine = new Line2(fullGeo, fullMat);
  fullLine.frustumCulled = false;
  const tailGeo = new LineGeometry();
  const tailPos = new Float32Array(TAIL * 3);
  tailGeo.setPositions(tailPos);
  const tailCol = new Float32Array(TAIL * 3);
  for (let j = 0; j < TAIL; j++) {
    const a = Math.pow(j / (TAIL - 1), 1.6);  // oldest → newest
    tailCol[j * 3] = VERDIGRIS.r * a * 1.15;
    tailCol[j * 3 + 1] = VERDIGRIS.g * a * 1.15;
    tailCol[j * 3 + 2] = VERDIGRIS.b * a * 1.15;
  }
  tailGeo.setColors(tailCol);
  const tailMat = new LineMaterial({
    linewidth: 3.25, vertexColors: true, transparent: true, opacity: 1,
    blending: THREE.AdditiveBlending, depthWrite: false,
  });
  const tailLine = new Line2(tailGeo, tailMat);
  tailLine.frustumCulled = false;
  root.add(fullLine, tailLine);

  let traceY = Y0;

  function disposeArms() {
    for (const a of arms) {
      a.ring.geometry.dispose();
      a.pane.geometry.dispose();
      armsGroup.remove(a.group, a.ring, a.pane);
    }
    arms = [];
  }

  /** terms: [{f, r, p}] with r in arbitrary units; the chain is scaled to fit the plate. */
  function setTerms(next) {
    disposeArms();
    terms = next.map((t) => ({ f: t.f, r: t.r, p: t.p || 0 }));
    DY = Math.min(DY_MAX, STACK / Math.max(1, terms.length));
    pinGeo?.dispose();
    pinGeo = new THREE.CylinderGeometry(0.042, 0.042, DY, 16).translate(0, DY / 2, 0);
    const total = terms.reduce((s, t) => s + Math.abs(t.r), 0) || 1;
    scale = REACH / total;
    terms.forEach((t, i) => {
      const y = Y0 + i * DY;
      const R = Math.abs(t.r) * scale;
      const group = new THREE.Group();
      const bar = new THREE.Mesh(barGeo, brass);
      const boss = new THREE.Mesh(bossGeo, brass);
      const pin = new THREE.Mesh(pinGeo, brass);
      group.add(bar, boss, pin);
      const tube = Math.max(0.012, Math.min(0.03, R * 0.014));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(R, tube, 8, Math.max(48, Math.round(R * 60))).rotateX(Math.PI / 2), glass);
      const pane = new THREE.Mesh(new THREE.CircleGeometry(R, Math.max(32, Math.round(R * 40))).rotateX(-Math.PI / 2), glassPane);
      ring.renderOrder = 2; pane.renderOrder = 1;
      armsGroup.add(group, ring, pane);
      arms.push({ group, bar, pin, ring, pane, y, R });
    });
    traceY = Y0 + (terms.length - 1) * DY + DY;  // the last pin's top
    // the full closed curve, sampled once
    const pts = new Float32Array((CURVE_SAMPLES + 1) * 3);
    for (let s = 0; s <= CURVE_SAMPLES; s++) {
      const th = (s / CURVE_SAMPLES) * Math.PI * 2;
      const [x, z] = tipAt(th);
      pts[s * 3] = x; pts[s * 3 + 1] = traceY; pts[s * 3 + 2] = z;
    }
    fullGeo.setPositions(pts);
    fullGeo.instanceCount = 0;
  }

  /** Tip position (world x, z) at angle θ with full radii. */
  function tipAt(th) {
    let x = 0, y = 0;
    for (const t of terms) {
      const a = t.f * th + t.p;
      x += t.r * scale * Math.cos(a);
      y += t.r * scale * Math.sin(a);
    }
    return [x, -y];
  }

  /**
   * Pose the machine.
   *  θ        current angle (radians of the base period)
   *  swing    0..1 per arm for the opening sequence (arms swing out from folded)
   *  collapse 0..1 every arm after the first shrinks away (scroll bridge to chapter II)
   *  drawn    how much of the period the tip has travelled since the trace started (0..1+)
   *  trace    0..1 opacity of the trace
   */
  function pose({ theta, swing = null, collapse = 0, drawn = 1, trace = 1 }) {
    let px = 0, pz = 0;
    for (let i = 0; i < arms.length; i++) {
      const a = arms[i];
      const t = terms[i];
      const s = swing ? swing[i] ?? 1 : 1;
      const k = i === 0 ? 1 : 1 - collapse;
      const len = a.R * s * k;
      const ang = t.f * theta + t.p + (1 - s) * -1.9 + (t.r < 0 ? Math.PI : 0);
      a.group.position.set(px, a.y, pz);
      a.group.rotation.y = ang;
      a.bar.scale.set(Math.max(len, 0.0001), 1, 1);
      a.bar.visible = len > 0.01;
      a.pin.position.x = len;
      a.pin.visible = i < arms.length - 1 && len > 0.0005 || i === arms.length - 1;
      const g = Math.max(s * k, 0.0001);
      a.ring.position.set(px, a.y - 0.03, pz);
      a.ring.scale.setScalar(g);
      a.pane.position.set(px, a.y - 0.035, pz);
      a.pane.scale.setScalar(g);
      a.ring.visible = a.pane.visible = g > 0.01;
      px += Math.cos(ang) * len;
      pz += -Math.sin(ang) * len;
    }
    bead.position.set(px, traceY + 0.01, pz);

    const segs = Math.min(CURVE_SAMPLES, Math.floor(drawn * CURVE_SAMPLES));
    fullGeo.instanceCount = segs;
    fullMat.opacity = 0.5 * trace;
    tailMat.opacity = trace;
    fullLine.visible = segs > 0 && trace > 0.01;
    tailLine.visible = drawn > 0 && trace > 0.01;
    if (tailLine.visible) {
      const span = Math.min(TAIL_SPAN, drawn) * Math.PI * 2;
      for (let j = 0; j < TAIL; j++) {
        const th = theta - span * (1 - j / (TAIL - 1));
        const [x, z] = tipAt(th);
        tailPos[j * 3] = x; tailPos[j * 3 + 1] = traceY + 0.002; tailPos[j * 3 + 2] = z;
      }
      // LineGeometry stores segments as (start, end) pairs in one interleaved buffer
      const buf = tailGeo.attributes.instanceStart.data;
      const arr = buf.array;
      for (let j = 0; j < TAIL - 1; j++) {
        const o = j * 6;
        arr[o] = tailPos[j * 3]; arr[o + 1] = tailPos[j * 3 + 1]; arr[o + 2] = tailPos[j * 3 + 2];
        arr[o + 3] = tailPos[j * 3 + 3]; arr[o + 4] = tailPos[j * 3 + 4]; arr[o + 5] = tailPos[j * 3 + 5];
      }
      buf.needsUpdate = true;
    }
  }

  function setResolution(w, h) {
    fullMat.resolution.set(w, h);
    tailMat.resolution.set(w, h);
  }

  return { scene, root, setTerms, pose, setResolution, get traceY() { return traceY; } };
}

/**
 * Default figure: a planet-like path with seven retrograde loops.
 * The two large terms are a deferent and an epicycle (frequency ratio 15 : 8, close to the
 * 1.88 : 1 ratio of Earth's and Mars's orbital frequencies, radius ratio 1 : 1.52 as for
 * Earth and Mars); four small terms make the loops uneven, as real loops are.
 */
export const DEFAULT_FIGURE = [
  { f: 8, r: 1.52, p: 0 },
  { f: 15, r: 1.0, p: 0.6 },
  { f: -6, r: 0.16, p: 1.1 },
  { f: 1, r: 0.12, p: 2.3 },
  { f: 22, r: 0.09, p: 0.4 },
  { f: -13, r: 0.06, p: 4.0 },
];
