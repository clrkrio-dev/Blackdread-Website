import * as THREE from 'three';
import { V, grid, add, lerp, sample, body, loft, tube, line, ball, stitch, ringOn, circle, rib } from './geometry.js';

/* Builds every piece of clothing once. The viewer then shows one at a time. */
export function buildGarments({ M, logo, letters }) {
  /* ---------- logo prints ---------- */
  const inks = [];
  function raised(map) {
    const c = document.createElement('canvas'), img = map.image; c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
    return new THREE.CanvasTexture(c);
  }
  function inkMat(map) {
    const m = new THREE.MeshStandardMaterial({ map, transparent: true, roughness: .42, bumpMap: raised(map), bumpScale: 2.5, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
    inks.push(m); return m;
  }
  /* wraps a print onto the front or back of a torso */
  function decal(parent, rows, map, cy, width, aspect, back) {
    const h = width / aspect;
    const g = grid(30, 30, (u, v) => {
      const y = cy - h / 2 + v * h, x = (u - .5) * width * (back ? -1 : 1);
      const rx = sample(rows, y)[0];
      const c = Math.sign(x) * Math.pow(Math.min(Math.abs(x) / rx, .98), 1.25);
      const a = back ? -Math.acos(c) : Math.acos(c);
      return body(rows, a, y, .003, .006);
    });
    add(parent, g, inkMat(map));
  }

  /* ---------- figure ---------- */
  const figure = new THREE.Group();
  const G = {}; ['base', 'hood', 'tee', 'hoodUp', 'cap', 'bare'].forEach(k => { G[k] = new THREE.Group(); figure.add(G[k]); });
  const sides = [-1, 1];

  /* cargo shorts */
  const hipRows = [[.86, .165, .105], [.93, .188, .125], [1.0, .172, .112], [1.04, .165, .108]];
  add(G.base, loft(hipRows, .002), M.short);
  sides.forEach(s => {
    add(G.base, tube([[s * .075, .96, 0], [s * .108, .76, .002], [s * .128, .55, .004]], [.102, .096, .082], .005), M.short);
    add(G.base, tube([[s * .1265, .578, .0038], [s * .128, .55, .004]], [.087, .087], 0, 6), M.short);
    const pocket = new THREE.Group(); G.base.add(pocket); pocket.position.set(s * .205, .69, .008); pocket.rotation.z = s * .1;
    add(pocket, new THREE.BoxGeometry(.04, .13, .11), M.short);
    add(pocket, new THREE.BoxGeometry(.05, .035, .118), M.short, s * .002, .072, 0);
    add(pocket, new THREE.BoxGeometry(.008, .014, .03), M.acid, s * .026, .065, 0);
  });
  line([V(0, 1.02, .113), V(0, .93, .128), V(0, .87, .108)], .0025, M.seam, G.base);
  sides.forEach(s => line([V(s * .025, 1.0, .122), V(s * .032, .93, .145), V(s * .03, .87, .14)], .0045, M.trim, G.base));

  [1.0, 1.033].forEach(y => stitch(G.base, ringOn(hipRows, y, .002, .0035), M.shortThread, true));
  sides.forEach(s => {
    [.562, .576].forEach(y => stitch(G.base, circle([s * .1275, y, .0038], [s * .02, -.21, .002], .0885), M.shortThread, true));
    [.057, -.052].forEach(z => stitch(G.base, [V(s * .231, .757, .008 + z), V(s * .229, .75, .008 + z), V(s * .217, .63, .008 + z)], M.shortThread));
  });

  /* hoodie */
  const hoodRows = [[.955, .19, .132], [.995, .2, .14], [1.04, .225, .158], [1.14, .212, .143], [1.28, .222, .15], [1.38, .245, .153], [1.455, .252, .135], [1.505, .2, .115], [1.545, .102, .086], [1.565, .08, .074]];
  add(G.hood, loft(hoodRows, .0045), M.top);
  add(G.hood, grid(240, 4, (u, v) => { const a = u * Math.PI * 2, y = lerp(.955, 1.005, v); return body(hoodRows, a, y, 0, .003 + Math.sin(a * 80) * .0017); }, true), M.top);
  function sleeve(group, pts, radii, amp) { add(group, tube(pts, radii, amp, 50), M.top); }
  sides.forEach(s => {
    sleeve(G.hood, [[s * .17, 1.43, -.005], [s * .268, 1.38, -.008], [s * .322, 1.17, -.018], [s * .352, 1.01, .012], [s * .362, .895, .04]], [.078, .085, .072, .068, .05], .008);
    add(G.hood, tube([[s * .361, .91, .037], [s * .365, .855, .046]], [.047, .041], 0, 8), M.top);
    ball(G.hood, M.top, .077, s * .185, 1.432, -.005, 1, .85, 1);
    /* kangaroo pocket stitching */
    line([1.04, 1.07, 1.11, 1.165].map((y, i) => body(hoodRows, Math.PI / 2 - s * [.92, .9, .78, .52][i], y, .0045, .005)), .0028, M.seam, G.hood);
  });
  line([.9, .45, 0, -.45, -.9].map(k => body(hoodRows, Math.PI / 2 - .52 * k / .9, 1.165, .0045, .005)), .0028, M.seam, G.hood);
  decal(G.hood, hoodRows, logo, 1.31, .2, 1.2394, false);
  decal(G.hood, hoodRows, logo, 1.3, .32, 1.2394, true);

  /* seams, double stitching and ribbed cuffs */
  [.998, 1.012].forEach(y => stitch(G.hood, ringOn(hoodRows, y, .0045, .0055), M.topThread, true));
  [0, Math.PI].forEach(a => stitch(G.hood, [1.05, 1.14, 1.24, 1.34].map(y => body(hoodRows, a, y, .0045, .003)), M.topThread));
  sides.forEach(s => {
    rib(G.hood, M.top, [s * .3605, .918, .035], [s * .365, .852, .047], .052, .043);
    stitch(G.hood, circle([s * .3605, .918, .035], [s * .07, -1, .18], .0545), M.topThread, true);
    stitch(G.hood, [1.042, 1.072, 1.112, 1.168].map((y, i) => body(hoodRows, Math.PI / 2 - s * [.87, .85, .74, .5][i], y, .0045, .0062)), M.topThread);
    add(G.hood, new THREE.TorusGeometry(.0075, .0028, 8, 20), M.trim, s * .038, 1.55, .091);
  });

  /* hood up */
  function hoodShell(group) {
    const g = new THREE.SphereGeometry(1, 64, 48, 0, Math.PI * 2, .98, Math.PI - .98);
    g.rotateX(Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), drop = y < -.3 ? (-.3 - y) : 0;
      p.setXYZ(i, x * (.132 + drop * .03), y * .16 - drop * .02, z * .142 - (z < -.6 ? (-.6 - z) * .03 : 0));
    }
    g.computeVertexNormals();
    add(group, g, M.top, 0, 1.695, .004);
    const rim = [];
    for (let i = 0; i <= 64; i++) {
      const a = i / 64 * Math.PI * 2, x = Math.cos(a) * Math.sin(.98), y = Math.sin(a) * Math.sin(.98), drop = y < -.3 ? (-.3 - y) : 0;
      rim.push(V(x * (.132 + drop * .03), 1.695 + y * .16 - drop * .02, .004 + Math.cos(.98) * .142));
    }
    line(rim, .009, M.top, group);
    stitch(group, rim.slice(0, 64).map(p => V(p.x * .93, 1.695 + (p.y - 1.695) * .93, p.z + .0095)), M.topThread, true);
  }
  hoodShell(G.hoodUp);
  sides.forEach(s => {
    line([V(s * .038, 1.55, .09), V(s * .043, 1.49, .136), V(s * .048, 1.445, .158), V(s * .05, 1.415, .163)], .004, M.trim, G.hood);
    add(G.hood, new THREE.CylinderGeometry(.006, .006, .028, 10), M.acid, s * .05, 1.402, .164);
  });
  /* hood resting on the back */
  const down = new THREE.Group(); G.hood.add(down);
  ball(down, M.top, .11, 0, 1.475, -.12, 1.15, .95, .48);
  add(down, new THREE.TorusGeometry(.083, .022, 16, 48), M.top, 0, 1.545, -.012).rotation.x = Math.PI / 2 - .15;

  /* tee */
  const teeRows = [[.98, .197, .133], [1.08, .192, .127], [1.25, .208, .138], [1.38, .232, .142], [1.455, .24, .125], [1.5, .19, .105], [1.535, .095, .078], [1.548, .064, .064]];
  add(G.tee, loft(teeRows, .003), M.top);
  add(G.tee, new THREE.TorusGeometry(.063, .008, 10, 48), M.top, 0, 1.547, 0).rotation.x = Math.PI / 2;
  sides.forEach(s => {
    sleeve(G.tee, [[s * .17, 1.428, -.004], [s * .27, 1.37, -.006], [s * .31, 1.23, -.012]], [.072, .07, .058], .003);
    ball(G.tee, M.top, .07, s * .18, 1.428, -.004, 1, .85, 1);
  });
  [.995, 1.008].forEach(y => stitch(G.tee, ringOn(teeRows, y, .003, .0035), M.topThread, true));
  [0, Math.PI].forEach(a => stitch(G.tee, [1.0, 1.12, 1.24, 1.33].map(y => body(teeRows, a, y, .003, .003)), M.topThread));
  stitch(G.tee, ringOn(teeRows, 1.537, 0, .004), M.topThread, true);
  sides.forEach(s => stitch(G.tee, circle([s * .31, 1.23, -.012], [s * .04, -.145, -.006], .0595, 0, -.012), M.topThread, true));
  decal(G.tee, teeRows, logo, 1.3, .23, 1.2394, false);
  decal(G.tee, teeRows, logo, 1.28, .32, 1.2394, true);

  /* cap */
  const crown = add(G.cap, new THREE.SphereGeometry(.107, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), M.cap, 0, 1.725, 0);
  crown.scale.set(1, .93, 1.06);
  const brim = new THREE.Shape();
  brim.moveTo(-.082, 0); brim.bezierCurveTo(-.09, .12, .09, .12, .082, 0); brim.quadraticCurveTo(0, .03, -.082, 0);
  const bg = new THREE.ExtrudeGeometry(brim, { depth: .006, bevelEnabled: false, curveSegments: 24 });
  bg.rotateX(Math.PI / 2);
  add(G.cap, bg, M.cap, 0, 1.73, .086).rotation.x = .09;
  add(G.cap, new THREE.SphereGeometry(.011, 16, 12), M.cap, 0, 1.826, 0);
  add(G.cap, grid(20, 10, (u, v) => {
    const phi = Math.PI / 2 + (.5 - u) * .95, th = 1.42 - v * .48, r = .1085;
    return V(Math.cos(phi) * Math.sin(th) * r, 1.725 + Math.cos(th) * r * .93, Math.sin(phi) * Math.sin(th) * r * 1.06);
  }), inkMat(letters));

  /* no head underneath, so the cap sits a little lower */
  G.cap.position.y = -.07;

  /* floor shadow and ring */
  const sc = document.createElement('canvas'); sc.width = sc.height = 256;
  const sg = sc.getContext('2d'), grad = sg.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, 'rgba(0,0,0,.75)'); grad.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = grad; sg.fillRect(0, 0, 256, 256);
  const floor = new THREE.Group();
  add(floor, new THREE.PlaneGeometry(1.3, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }), 0, 0, 0).rotation.x = -Math.PI / 2;
  add(floor, new THREE.RingGeometry(.62, .626, 96), new THREE.MeshBasicMaterial({ color: 0x8cf650, transparent: true, opacity: .55 }), 0, .001, 0).rotation.x = -Math.PI / 2;

  /* ---------- finer construction ---------- */
  const UP = V(0, 1, 0);
  function disc(parent, mat, pos, normal, r, h = .004) { const m = add(parent, new THREE.CylinderGeometry(r, r, h, 24), mat, pos.x, pos.y, pos.z); m.quaternion.setFromUnitVectors(UP, normal.clone().normalize()); return m; }
  function eyelet(parent, mat, pos, normal, r) { const m = add(parent, new THREE.TorusGeometry(r, r * .34, 8, 20), mat, pos.x, pos.y, pos.z); m.quaternion.setFromUnitVectors(V(0, 0, 1), normal.clone().normalize()); }
  const onBody = (rows, amp, list, off) => list.map(([a, y]) => body(rows, a, y, amp, off));

  /* shoulder and armhole seams with twin needle stitching */
  [[G.hood, hoodRows, .0045, 1.49], [G.tee, teeRows, .003, 1.49]].forEach(([g, rows, amp, top]) => sides.forEach(s => {
    const mid = Math.PI / 2 - s * Math.PI / 2;
    const shoulder = onBody(rows, amp, [0, .25, .5, .75, 1].map(t => [mid, lerp(top + .035, 1.45, t)]), .004);
    line(shoulder, .0016, M.seam, g); [-.006, .006].forEach(z => stitch(g, shoulder.map(p => V(p.x, p.y + .001, p.z + z)), M.topThread));
  }));
  /* hoodie armhole and sleeve seams */
  sides.forEach(s => {
    [0, .009].forEach(k => stitch(G.hood, circle([s * .245, 1.39, -.007], [s * .09, -.05, 0], .0855, 0, k), M.topThread, true));
    stitch(G.hood, [[.35, 1.345], [.39, 1.17], [.415, 1.02], [.41, .93]].map(([x, y]) => V(s * x, y, .012)), M.topThread);
    [0, .008].forEach(k => stitch(G.tee, circle([s * .245, 1.385, -.005], [s * .1, -.058, 0], .0765, 0, k), M.topThread, true));
  });

  /* shorts: elastic waistband, side seams, pocket pleats and snaps */
  add(G.base, grid(300, 8, (u, v) => { const a = u * Math.PI * 2; return body(hipRows, a, lerp(.998, 1.042, v), 0, .0045 + Math.sin(a * 66) * .0022 * Math.sin(v * Math.PI)); }, true), M.short);
  sides.forEach(s => {
    const mid = Math.PI / 2 - s * Math.PI / 2;
    stitch(G.base, onBody(hipRows, .002, [1.0, .96, .92, .87].map(y => [mid, y]), .004), M.shortThread);
    stitch(G.base, onBody(hipRows, .002, [[.5, .995], [.62, .97], [.82, .945], [1.0, .93]].map(([k, y]) => [mid + s * k * 1.05, y]), .006), M.shortThread);
    const px = s * .229;
    [-.022, .03].forEach(z => line([V(px, .745, z), V(s * .23, .69, z), V(px, .628, z)], .0015, M.seam, G.base));
    stitch(G.base, [V(s * .236, .745, .064), V(s * .236, .745, -.048)], M.shortThread);
    [-.028, .044].forEach(z => disc(G.base, M.metal, V(s * .236, .757, z), V(s, .1, 0), .0065));
    eyelet(G.base, M.metal, V(s * .025, 1.004, .1235), V(0, 0, 1), .0055);
    disc(G.base, M.acid, V(s * .03, .862, .14), UP, .0058, .022);
  });

  /* hood centre seam and metal drawcord tips */
  const hoodArc = Array.from({ length: 24 }, (_, i) => { const t = lerp(-.55, Math.PI * .82, i / 23); return V(0, 1.695 + Math.sin(Math.max(t, -.3)) * .1615, .004 - Math.cos(t) * .1435 + (t < 0 ? .012 : 0)); });
  line(hoodArc.slice(5), .0022, M.seam, G.hoodUp);
  [-.006, .006].forEach(x => stitch(G.hoodUp, hoodArc.slice(5).map(p => V(x, p.y + .001, p.z)), M.topThread));
  sides.forEach(s => disc(G.hood, M.metal, V(s * .05, 1.386, .164), UP, .0066, .007));

  /* cap: six panel seams, eyelets, brim stitch rows and back strap */
  const dome = (phi, th, off = 0) => V(Math.cos(phi) * Math.sin(th) * (.107 + off), 1.725 + Math.cos(th) * (.107 + off) * .93, Math.sin(phi) * Math.sin(th) * (.107 + off) * 1.06);
  for (let k = 0; k < 6; k++) {
    const phi = Math.PI / 2 + k * Math.PI / 3;
    const seamLine = d => Array.from({ length: 16 }, (_, i) => dome(phi + d, .08 + i / 15 * 1.46, .0012));
    if (k) line(seamLine(0), .0009, M.seam, G.cap);
    if (k) stitch(G.cap, seamLine(.04).slice(4), M.capThread);
    const e = dome(phi + Math.PI / 6, .62, .001); eyelet(G.cap, M.capThread, e, e.clone().sub(V(0, 1.725, 0)), .0036);
  }
  const brimPath = new THREE.CubicBezierCurve(new THREE.Vector2(-.082, 0), new THREE.Vector2(-.09, .12), new THREE.Vector2(.09, .12), new THREE.Vector2(.082, 0)).getPoints(30);
  [.9, .72].forEach(k => stitch(G.cap, brimPath.slice(2, 29).map(p => { const z = p.y * k + .006; return V(p.x * (.55 + .45 * k), 1.7312 - z * .09, .086 + z); }), M.capThread));
  line(Array.from({ length: 33 }, (_, i) => dome(i / 32 * Math.PI * 2, Math.PI / 2 - .02, .001)), .0032, M.cap, G.cap);
  line([-.5, -.25, 0, .25, .5].map(d => dome(-Math.PI / 2 + d, 1.47, .0035)), .0055, M.seam, G.cap);
  disc(G.cap, M.metal, dome(-Math.PI / 2, 1.47, .0095), V(0, 0, -1), .008);

  return { figure, G, down, floor };
}
