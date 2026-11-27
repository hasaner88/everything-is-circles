// Procedural textures for the orrery, drawn once on a 2D canvas:
//  - the enamel base plate, engraved like an instrument dial (graticule + degree scale)
//  - a brushed-metal roughness map for the brass parts
import * as THREE from 'three';

const ENAMEL = '#13263B';
const ENAMEL_DEEP = '#0B1A2B';

/** Top face of the base plate. The cylinder cap maps the texture's inscribed circle to the plate edge. */
export function makePlateTexture(renderer, size = 2048) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const R = size / 2;
  g.translate(R, R);

  // enamel ground, slightly darker toward the rim like a fired dial
  const ground = g.createRadialGradient(0, 0, R * 0.05, 0, 0, R);
  ground.addColorStop(0, '#18304A');
  ground.addColorStop(0.75, ENAMEL);
  ground.addColorStop(1, ENAMEL_DEEP);
  g.fillStyle = ground;
  g.fillRect(-R, -R, size, size);

  const ivory = (a) => `rgba(230, 232, 224, ${a})`;
  const brass = (a) => `rgba(203, 164, 94, ${a})`;
  const line = (w, style) => { g.lineWidth = w; g.strokeStyle = style; };

  // graticule: concentric circles and radial lines every 15°
  const rOuter = R * 0.965;      // inner edge of the degree band
  const rBand = R * 0.86;
  line(size / 1400, ivory(0.16));
  for (let k = 1; k <= 7; k++) {
    g.beginPath(); g.arc(0, 0, (rBand * k) / 8, 0, Math.PI * 2); g.stroke();
  }
  for (let d = 0; d < 360; d += 15) {
    const a = (d * Math.PI) / 180;
    g.beginPath();
    g.moveTo(Math.cos(a) * rBand * 0.125, Math.sin(a) * rBand * 0.125);
    g.lineTo(Math.cos(a) * rBand, Math.sin(a) * rBand);
    g.stroke();
  }
  // dotted circle halfway, like a chart's ecliptic
  line(size / 900, ivory(0.22));
  g.setLineDash([size / 400, size / 160]);
  g.beginPath(); g.arc(0, 0, rBand * 0.625, 0, Math.PI * 2); g.stroke();
  g.setLineDash([]);

  // degree band: brass rules + 360 ticks
  line(size / 700, brass(0.7));
  g.beginPath(); g.arc(0, 0, rBand, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(0, 0, rOuter, 0, Math.PI * 2); g.stroke();
  for (let d = 0; d < 360; d++) {
    const a = (d * Math.PI) / 180;
    const len = d % 10 === 0 ? 0.42 : d % 5 === 0 ? 0.28 : 0.16;
    line(d % 10 === 0 ? size / 900 : size / 1500, brass(d % 5 === 0 ? 0.75 : 0.5));
    g.beginPath();
    g.moveTo(Math.cos(a) * rBand, Math.sin(a) * rBand);
    g.lineTo(Math.cos(a) * (rBand + (rOuter - rBand) * len), Math.sin(a) * (rBand + (rOuter - rBand) * len));
    g.stroke();
  }
  // numerals every 30°, counter-clockwise like a math angle (texture v runs toward −z)
  g.fillStyle = brass(0.85);
  g.font = `300 ${Math.round(size * 0.026)}px Spectral, Georgia, serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  const rNum = rBand + (rOuter - rBand) * 0.72;
  for (let d = 0; d < 360; d += 30) {
    const a = (-d * Math.PI) / 180;
    g.save();
    g.rotate(a + Math.PI / 2);
    g.translate(0, -rNum);
    g.fillText(String(d), 0, 0);
    g.restore();
  }

  // a faint darker well around the hub, so the spindle sits in something
  const well = g.createRadialGradient(0, 0, 0, 0, 0, R * 0.16);
  well.addColorStop(0, 'rgba(5, 12, 22, 0.55)');
  well.addColorStop(1, 'rgba(5, 12, 22, 0)');
  g.fillStyle = well;
  g.beginPath(); g.arc(0, 0, R * 0.16, 0, Math.PI * 2); g.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return tex;
}

/** Fine directional streaks: a brushed finish breaks up the brass highlights. */
export function makeBrushedRoughness(size = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = 'rgb(92,92,92)';          // base roughness ≈ 0.36
  g.fillRect(0, 0, size, size);
  // deterministic pseudo-random streaks (no Math.random, so every load looks the same)
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 900; i++) {
    const y = rnd() * size;
    const v = 70 + rnd() * 50;
    g.fillStyle = `rgba(${v},${v},${v},0.35)`;
    g.fillRect(0, y, size, 0.6 + rnd() * 1.2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
