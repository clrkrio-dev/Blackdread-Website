import * as THREE from 'three';

/* ---------- geometry helpers ---------- */
export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export function grid(nu, nv, fn, closed) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
    const p = fn(i / nu, j / nv); pos.push(p.x, p.y, p.z); uv.push(i / nu, j / nv);
  }
  const w = nu + 1;
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = j * w + i; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  if (closed) {
    const n = g.attributes.normal, a = V(0, 0, 0), b = V(0, 0, 0);
    for (let j = 0; j <= nv; j++) {
      a.fromBufferAttribute(n, j * w); b.fromBufferAttribute(n, j * w + nu); a.add(b).normalize();
      n.setXYZ(j * w, a.x, a.y, a.z); n.setXYZ(j * w + nu, a.x, a.y, a.z);
    }
  }
  return g;
}
export function add(parent, geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); parent.add(m); return m; }
export const lerp = THREE.MathUtils.lerp;
export function sample(rows, y) {
  let i = 0; while (i < rows.length - 2 && y > rows[i + 1][0]) i++;
  const a = rows[i], b = rows[i + 1], t = THREE.MathUtils.clamp((y - a[0]) / (b[0] - a[0]), 0, 1);
  return [lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}
const hash = (x, y, z) => { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); };
function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), f = t => t * t * (3 - 2 * t), u = f(x - X), v = f(y - Y), w = f(z - Z);
  const at = (j, k) => lerp(hash(X, Y + j, Z + k), hash(X + 1, Y + j, Z + k), u);
  return lerp(lerp(at(0, 0), at(1, 0), v), lerp(at(0, 1), at(1, 1), v), w) * 2 - 1;
}
/* creases run mostly sideways, so the noise is stretched along y */
const crease = (x, y, z) => { const n = 1 - Math.abs(noise(x, y, z)); return n * n * n; };
const folds = (a, y) => { const x = Math.cos(a), z = Math.sin(a); return 1.3 * noise(x * 2.2, y * 11, z * 2.2) + .6 * (crease(x * 2.4 + 5, y * 20 + x * 5, z * 2.4) - .3) + .3 * noise(x * 7, y * 38, z * 7); };
const bell = (v, c, w) => Math.exp(-(((v - c) / w) ** 2));
/* boxy cross section; angle PI/2 faces front */
export function body(rows, a, y, amp = .004, off = 0) {
  const [rx, rz] = sample(rows, y), c = Math.cos(a), s = Math.sin(a), e = 2 / 2.5, lo = rows[0][0];
  /* fabric bunching above the hem and pulling from the armpits */
  const bunch = Math.sin((y - lo) * 190 + 2.5 * noise(c * 3, y * 9, s * 3)) * bell(y, lo + .09, .04);
  const pull = lo < 1.2 && rows[rows.length - 1][0] > 1.4 ? Math.sin((y - Math.abs(c) * .16) * 120) * bell(y, 1.31, .09) * Math.pow(Math.abs(c), 3) : 0;
  const d = (folds(a, y) + .3 * bunch + .7 * pull) * amp + off;
  return V(Math.sign(c) * Math.pow(Math.abs(c), e) * (rx + d), y, Math.sign(s) * Math.pow(Math.abs(s), e) * (rz + d));
}
export function loft(rows, amp) {
  const y0 = rows[0][0], y1 = rows[rows.length - 1][0];
  return grid(200, 200, (u, v) => body(rows, u * Math.PI * 2, lerp(y0, y1, v), amp), true);
}
export function tube(points, radii, amp = 0, seg = 40) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => V(...p)));
  seg = Math.max(seg, amp ? 160 : seg);
  const fr = curve.computeFrenetFrames(seg, false);
  return grid(96, seg, (u, v) => {
    const j = Math.round(v * seg), a = -u * Math.PI * 2;
    const bend = amp * (Math.sin(v * 95 + a * 1.6) * Math.exp(-((v - .53) ** 2) / .006) + .8 * Math.sin(v * 120 - a) * Math.exp(-((v - .86) ** 2) / .003)) * .45;
    const k = v * (radii.length - 1), i = Math.min(Math.floor(k), radii.length - 2);
    const r = lerp(radii[i], radii[i + 1], k - i) + folds(a, v * .6) * amp * Math.sin(v * Math.PI) + bend;
    return curve.getPointAt(v).addScaledVector(fr.normals[j], Math.cos(a) * r).addScaledVector(fr.binormals[j], Math.sin(a) * r);
  }, true);
}
export const line = (pts, r, mat, parent) => add(parent, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 6), mat);
export const ball = (parent, mat, r, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = add(parent, new THREE.SphereGeometry(r, 40, 28), mat, x, y, z); m.scale.set(sx, sy, sz); return m; };

/* ---------- stitching and ribbing ---------- */
const dash = new THREE.BoxGeometry(.0017, .0017, .0062);
export function stitch(group, pts, mat, closed = false) {
  const curve = new THREE.CatmullRomCurve3(pts, closed), n = Math.max(2, Math.floor(curve.getLength() / .0095));
  const m = new THREE.InstancedMesh(dash, mat, n), o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const t = (i + .5) / n; o.position.copy(curve.getPointAt(t)); o.lookAt(o.position.clone().add(curve.getTangentAt(t))); o.updateMatrix(); m.setMatrixAt(i, o.matrix);
  }
  group.add(m);
}
export const ringOn = (rows, y, amp, off) => Array.from({ length: 72 }, (_, i) => body(rows, i / 72 * Math.PI * 2, y, amp, off));
/* circle around a limb, centred at c, facing along axis */
export function circle(c, axis, r, ribs = 0, shift = 0) {
  const d = V(...axis).normalize(), u = V(0, 0, 1).cross(d).normalize(), w = d.clone().cross(u);
  return Array.from({ length: 48 }, (_, i) => { const a = i / 48 * Math.PI * 2; return V(...c).addScaledVector(d, shift).addScaledVector(u, Math.cos(a) * r).addScaledVector(w, Math.sin(a) * r); });
}
/* ribbed band between two points */
export function rib(group, mat, p0, p1, r0, r1) {
  const a = V(...p0), d = V(...p1).sub(a), u = V(0, 0, 1).cross(d).normalize(), w = d.clone().normalize().cross(u);
  add(group, grid(160, 6, (i, v) => {
    const t = -i * Math.PI * 2, r = lerp(r0, r1, v) + Math.sin(t * 34) * .0017;
    return a.clone().addScaledVector(d, v).addScaledVector(u, Math.cos(t) * r).addScaledVector(w, Math.sin(t) * r);
  }, true), mat);
}
