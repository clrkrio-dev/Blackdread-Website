import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { V, lerp } from './geometry.js';
import { createMaterials } from './materials.js';
import { buildGarments } from './garments.js';
import { drawSwatch } from './swatch.js';
import { ITEMS } from '../data.js';
import logoUrl from '../assets/logo.png';
import lettersUrl from '../assets/let.png';

const VIEWS = { front: .22, side: Math.PI / 2, back: Math.PI, print: 0 };

/* All the three.js work lives here. React only calls the methods returned at the bottom. */
export async function createViewer(canvas, { onPointerDown } = {}) {
  const loader = new THREE.TextureLoader();
  const [logo, letters] = await Promise.all([logoUrl, lettersUrl].map(u => loader.loadAsync(u)));
  [logo, letters].forEach(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 860px)');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
  const camera = new THREE.PerspectiveCamera(28, 1, .1, 50);
  const light = (color, i, x, y, z) => { const l = new THREE.DirectionalLight(color, i); l.position.set(x, y, z); scene.add(l); return l; };
  const key = light(0xffffff, 2.3, 0, 3, 3);
  light(0x8cf650, 2.4, -3, 1.5, -1.5);
  light(0xf2343f, 1.6, 3, 1, -2);
  light(0xffffff, 1.6, 0, 3, -3);

  const materials = createMaterials();
  const { M, bump, jersey, knitCanvas } = materials;
  const { figure, G, down, floor } = buildGarments({ M, logo, letters });
  scene.add(figure, floor);

  /* soft self shadows */
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .006;
  Object.assign(key.shadow.camera, { left: -.65, right: .65, top: .9, bottom: -.9, near: .1, far: 12 });
  key.target.position.set(0, 1.25, 0); scene.add(key.target);
  figure.traverse(o => { if (o.isMesh && !o.material.transparent) o.castShadow = o.receiveShadow = true; });

  let options = { item: 'hood', color: 0, hoodUp: true };
  let custom = null, view = 'front', detail = null, tween = null, fit = 3, onFrame = null;

  function leaveCustom() {
    if (!custom) return;
    figure.remove(custom); custom = null; Object.values(G).forEach(g => figure.add(g));
  }

  function setOptions(next) {
    leaveCustom();
    options = next;
    const { item, color, hoodUp } = options;
    const dye = k => ITEMS[k].colors[k === item ? color : 0][1];
    M.top.color.set(dye(item === 'tee' ? 'tee' : 'hood')); M.short.color.set(dye('short')); M.cap.color.set(dye('cap'));
    const thread = (m, base) => { const l = base.getHSL({}).l; m.color.copy(base).lerp(new THREE.Color(l > .25 ? 0x000000 : 0xffffff), l > .25 ? .35 : .16); };
    thread(M.topThread, M.top.color); thread(M.shortThread, M.short.color); thread(M.capThread, M.cap.color);
    M.capThread.color.lerp(M.cap.color, .45);
    M.top.bumpMap = item === 'tee' ? jersey : bump;
    G.base.visible = item === 'short'; G.hood.visible = item === 'hood'; G.tee.visible = item === 'tee'; G.cap.visible = item === 'cap';
    G.hoodUp.visible = item === 'hood' && hoodUp; down.visible = !hoodUp;
  }

  /* ---------- camera ---------- */
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false; controls.enableDamping = true; controls.dampingFactor = .09;
  controls.minPolarAngle = .5; controls.maxPolarAngle = 1.75; controls.autoRotateSpeed = 2.4;
  const touch = () => { canvas.style.touchAction = narrow.matches ? 'pan-y' : 'none'; controls.enableZoom = !narrow.matches; };
  narrow.addEventListener('change', touch); touch();

  /* y = middle of the piece, h and w = its size, print = [height, zoom] of the logo close-up */
  function frame() {
    const { item, hoodUp } = options;
    if (custom) return { y: 1.12, h: 1.4, w: .9, floor: .4, ring: 1, phi: 1.5, print: [1.3, .5] };
    if (item === 'hood') return hoodUp ? { y: 1.36, h: 1.03, w: .9, floor: .74, ring: .85, phi: 1.5, print: [1.31, .42] }
                                       : { y: 1.22, h: .75, w: .9, floor: .74, ring: .85, phi: 1.5, print: [1.31, .55] };
    if (item === 'tee') return { y: 1.27, h: .62, w: .76, floor: .86, ring: .75, phi: 1.45, print: [1.3, .6] };
    if (item === 'short') return { y: .79, h: .52, w: .58, floor: .42, ring: .6, phi: 1.45, print: [.8, 1] };
    return { y: 1.7, h: .2, w: .3, floor: 1.54, ring: .28, phi: 1.3, print: [1.71, .7] };
  }
  function refit() {
    const F = frame(), half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    fit = Math.max(F.h * 1.5 / 2 / half, F.w * (camera.aspect > .8 ? 1.65 : 1.25) / 2 / (half * camera.aspect));
    controls.minDistance = fit * .25; controls.maxDistance = fit * 1.5;
    floor.position.y = F.floor; floor.scale.setScalar(F.ring);
  }
  function place(theta, target, dist, phi = 1.5) {
    controls.target.copy(target);
    camera.position.setFromSphericalCoords(dist, phi, theta).add(target);
  }
  function fly(theta, target, dist, instant, phi = 1.5) {
    if (instant || reduced) { place(theta, target, dist, phi); tween = null; return; }
    const cur = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    const d = Math.atan2(Math.sin(theta - cur.theta), Math.cos(theta - cur.theta));
    tween = { t0: performance.now(), th: cur.theta, d, from: controls.target.clone(), to: target, r: cur.radius, tr: dist, p: cur.phi, tp: phi };
  }
  function go(name, instant) {
    view = name; detail = null;
    refit();
    const F = frame(), zoomed = name === 'print';
    fly(VIEWS[name], V(0, zoomed ? F.print[0] : F.y, 0), fit * (zoomed ? F.print[1] : 1), instant, F.phi);
  }
  function focus(d) {
    detail = d;
    const dir = V(Math.sin(d.face), 0, Math.cos(d.face)), at = d.aim ? V(...d.aim) : V(...d.at).addScaledVector(dir, -.06);
    fly(d.face + .18, at, fit * d.zoom);
  }

  /* where a detail's spot is on screen, and whether it faces the camera */
  const proj = V(0, 0, 0), toCam = V(0, 0, 0);
  function project(d) {
    proj.set(...d.at).project(camera); toCam.copy(camera.position).sub(V(...d.at)).normalize();
    const facing = toCam.dot(V(Math.sin(d.face), 0, Math.cos(d.face))) > .35;
    return {
      x: (proj.x + 1) / 2 * canvas.clientWidth, y: (1 - proj.y) / 2 * canvas.clientHeight,
      visible: !custom && facing && Math.abs(proj.x) < .93 && Math.abs(proj.y) < .9
    };
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    refit();
  }
  setOptions(options); resize(); go('front', true);
  const observer = new ResizeObserver(() => { resize(); if (detail) focus(detail); else go(view, true); });
  observer.observe(canvas);

  const pointerDown = () => { tween = null; controls.autoRotate = false; onPointerDown?.(); };
  canvas.addEventListener('pointerdown', pointerDown);

  renderer.setAnimationLoop(now => {
    if (tween) {
      const k = Math.min((now - tween.t0) / 900, 1), e = 1 - Math.pow(1 - Math.max(k, 0), 3);
      place(tween.th + tween.d * e, tween.from.clone().lerp(tween.to, e), lerp(tween.r, tween.tr, e), lerp(tween.p, tween.tp, e));
      if (k === 1) tween = null;
    }
    controls.update(); key.position.copy(camera.position); key.position.y += 1.6; key.position.x += .8;
    renderer.render(scene, camera); onFrame?.();
  });

  return {
    setOptions, go, focus, project,
    setSpin(on) { if (on) tween = null; controls.autoRotate = on; },
    setFrameListener(fn) { onFrame = fn; },
    drawSwatch(target, d) { drawSwatch(target, d, { M, knitCanvas, logo }); },
    async loadModel(file) {
      const gltf = await new GLTFLoader().parseAsync(await file.arrayBuffer(), '');
      const obj = gltf.scene, box = new THREE.Box3().setFromObject(obj), size = box.getSize(V(0, 0, 0)), mid = box.getCenter(V(0, 0, 0));
      const k = 1.4 / size.y; obj.scale.multiplyScalar(k); obj.position.set(-mid.x * k, -box.min.y * k + .42, -mid.z * k);
      if (custom) figure.remove(custom);
      Object.values(G).forEach(g => figure.remove(g));
      custom = new THREE.Group(); custom.add(obj); figure.add(custom);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      observer.disconnect(); narrow.removeEventListener('change', touch);
      canvas.removeEventListener('pointerdown', pointerDown);
      controls.dispose(); pmrem.dispose(); renderer.dispose();
    }
  };
}
