import { useEffect, useRef, useState } from 'react';
import './GlbViewer.css';

const VIEW_ANGLE = { front: 0.22, side: Math.PI / 2, back: Math.PI, print: 0 };
const BASE_DIST = 4.2;
const TARGET_Y = 1.12;

export default function GlbViewer({ src, view = 'front', label = '', onError, paused = false, zoomable = true }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const fitRef = useRef(BASE_DIST);
  const pausedRef = useRef(paused);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    pausedRef.current = paused || !visible;
  }, [paused, visible]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setReady(false);
    let disposed = false;
    let cleanup = null;

    (async () => {
      const THREE = await import('three');
      const { OrbitControls } = await import('three/addons/controls/OrbitControls.js');
      const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js');
      const { GLTFLoader } = await import('three/addons/loaders/GLTFLoader.js');
      if (disposed || !canvasRef.current || !wrapRef.current) return;

      const canvas = canvasRef.current;
      const wrap = wrapRef.current;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const narrow = window.matchMedia('(max-width: 860px)');

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.0;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
      camera.position.setFromSphericalCoords(BASE_DIST, 1.5, VIEW_ANGLE.front).add(new THREE.Vector3(0, TARGET_Y, 0));

      const key = new THREE.DirectionalLight(0xffffff, 2.3);
      key.position.set(0, 3, 3);
      key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048);
      key.shadow.bias = -0.0004;
      key.shadow.normalBias = 0.006;
      Object.assign(key.shadow.camera, { left: -0.65, right: 0.65, top: 0.9, bottom: -0.9, near: 0.1, far: 12 });
      key.target.position.set(0, TARGET_Y, 0);
      scene.add(key, key.target);

      const rim = new THREE.DirectionalLight(0xffffff, 1.3);
      rim.position.set(-3, 1.5, -1.5);
      scene.add(rim);

      const floor = new THREE.Mesh(
        new THREE.CircleGeometry(0.95, 48),
        new THREE.ShadowMaterial({ opacity: 0.3 }),
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.y = 0.42;
      floor.receiveShadow = true;
      scene.add(floor);

      const controls = new OrbitControls(camera, canvas);
      controls.enablePan = false;
      controls.enableDamping = true;
      controls.dampingFactor = 0.09;
      controls.minPolarAngle = 0.5;
      controls.maxPolarAngle = 1.75;
      controls.minDistance = 1.1;
      controls.maxDistance = 8;
      controls.autoRotateSpeed = 2.4;
      controls.target.set(0, TARGET_Y, 0);

      const touch = () => {
        canvas.style.touchAction = narrow.matches ? 'pan-y' : 'none';
        controls.enableZoom = zoomable && !narrow.matches;
      };
      narrow.addEventListener('change', touch);
      touch();

      let tween = null;
      const fly = (theta, dist, targetY, instant) => {
        const target = new THREE.Vector3(0, targetY, 0);
        if (instant || reduced) {
          controls.target.copy(target);
          camera.position.setFromSphericalCoords(dist, 1.5, theta).add(target);
          tween = null;
          return;
        }
        const cur = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
        const d = Math.atan2(Math.sin(theta - cur.theta), Math.cos(theta - cur.theta));
        tween = {
          t0: performance.now(),
          th: cur.theta,
          d,
          from: controls.target.clone(),
          to: target,
          r: cur.radius,
          tr: dist,
        };
      };

      const onCanvasPointerDown = () => {
        tween = null;
        controls.autoRotate = false;
      };
      canvas.addEventListener('pointerdown', onCanvasPointerDown);

      const resize = () => {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(wrap);
      resize();

      renderer.setAnimationLoop((now) => {
        if (pausedRef.current) return;
        if (tween) {
          const k = Math.min((now - tween.t0) / 700, 1);
          const e = 1 - Math.pow(1 - Math.max(k, 0), 3);
          const target = tween.from.clone().lerp(tween.to, e);
          const theta = tween.th + tween.d * e;
          const radius = tween.r + (tween.tr - tween.r) * e;
          controls.target.copy(target);
          camera.position.setFromSphericalCoords(radius, 1.5, theta).add(target);
          if (k === 1) tween = null;
        }
        controls.update();
        renderer.render(scene, camera);
      });

      apiRef.current = {
        fly,
        setSpin(on) {
          if (on) tween = null;
          controls.autoRotate = on && !reduced;
        },
      };

      cleanup = () => {
        renderer.setAnimationLoop(null);
        observer.disconnect();
        narrow.removeEventListener('change', touch);
        canvas.removeEventListener('pointerdown', onCanvasPointerDown);
        controls.dispose();
        pmrem.dispose();
        scene.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
          for (const m of mats) {
            for (const keyName of Object.keys(m)) {
              const v = m[keyName];
              if (v && v.isTexture) v.dispose();
            }
            m.dispose();
          }
        });
        renderer.dispose();
        apiRef.current = null;
      };

      try {
        const gltf = await new GLTFLoader().loadAsync(src);
        if (disposed) return;
        const obj = gltf.scene;
        const box = new THREE.Box3().setFromObject(obj);
        const size = box.getSize(new THREE.Vector3());
        const mid = box.getCenter(new THREE.Vector3());
        const k = 1.4 / Math.max(size.y, 0.0001);
        obj.scale.multiplyScalar(k);
        obj.position.set(-mid.x * k, -box.min.y * k + 0.42, -mid.z * k);
        obj.traverse((o) => {
          if (o.isMesh) {
            o.castShadow = true;
            const mats = Array.isArray(o.material) ? o.material : [o.material];
            for (const m of mats) {
              if (m && m.isMeshStandardMaterial) m.envMapIntensity = 0.4;
            }
          }
        });
        scene.add(obj);
        const tanHalf = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        const fitH = (size.y * k) / 2 / tanHalf;
        const fitW = (size.x * k) / 2 / (tanHalf * camera.aspect);
        fitRef.current = Math.max(fitH, fitW) * 1.25;
        controls.maxDistance = Math.max(8, fitRef.current * 1.6);
        controls.minDistance = Math.max(0.5, fitRef.current * 0.18);
        fly(VIEW_ANGLE.front, fitRef.current, TARGET_Y, true);
        setReady(true);
      } catch {
        if (!disposed && onError) onError();
      }
    })();

    return () => {
      disposed = true;
      if (cleanup) cleanup();
    };
  }, [src]);

  useEffect(() => {
    const api = apiRef.current;
    if (!api || !ready) return;
    if (view === 'spin') {
      api.fly(VIEW_ANGLE.front, fitRef.current, TARGET_Y, false);
      api.setSpin(true);
      return;
    }
    api.setSpin(false);
    const zoomed = view === 'print';
    api.fly(VIEW_ANGLE[view] ?? VIEW_ANGLE.front, fitRef.current * (zoomed ? 0.55 : 1), zoomed ? 1.3 : TARGET_Y, false);
  }, [view, ready]);

  return (
    <div className="glb-wrap" ref={wrapRef}>
      <canvas ref={canvasRef} className="glb-canvas" aria-label={label || '3D product model. Drag to rotate.'} />
    </div>
  );
}
