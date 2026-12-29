import * as THREE from 'three';

/* Fabric textures are drawn on a canvas, so there are no texture files to load. */
export function createMaterials() {
  /* ---------- materials ---------- */
  /* knit loops: columns of small V shapes plus fibre noise */
  function knit() {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'); g.fillStyle = '#555'; g.fillRect(0, 0, 256, 256); g.lineCap = 'round';
    for (let y = -8; y < 264; y += 8) for (let x = 0; x < 256; x += 8) {
      g.lineWidth = 3; g.strokeStyle = '#c8c8c8'; g.beginPath(); g.moveTo(x + 1.5, y); g.lineTo(x + 4, y + 7); g.lineTo(x + 6.5, y); g.stroke();
    }
    for (let i = 0; i < 9000; i++) { const v = Math.random() * 255 | 0; g.fillStyle = `rgba(${v},${v},${v},.45)`; g.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5); }
    return c;
  }
  const knitCanvas = knit();
  const bump = new THREE.CanvasTexture(knitCanvas); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(7, 7);
  function tex(c, rep, srgb) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
  function canvasOf(n) { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d')]; }
  /* twill: diagonal ribs; heather: soft fibre speckle that multiplies the dye colour */
  const [twillC, tg] = canvasOf(256); tg.fillStyle = '#444'; tg.fillRect(0, 0, 256, 256); tg.strokeStyle = '#ccc'; tg.lineWidth = 3.5;
  for (let k = -256; k < 512; k += 8) { tg.beginPath(); tg.moveTo(k, 0); tg.lineTo(k + 256, 256); tg.stroke(); }
  const [heatC, hg] = canvasOf(512); hg.fillStyle = '#eee'; hg.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26000; i++) { const v = Math.random() < .5 ? 255 : 150 + Math.random() * 60 | 0; hg.fillStyle = `rgb(${v},${v},${v})`; hg.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random(), 2 + Math.random() * 3); }
  const jersey = tex(knitCanvas, 12), twill = tex(twillC, 9), heather = tex(heatC, 4, true);
  const cloth = () => new THREE.MeshPhysicalMaterial({ roughness: .92, metalness: 0, map: heather, bumpMap: bump, bumpScale: 1.5, sheen: .7, sheenRoughness: .7, sheenColor: 0x555a55, side: THREE.DoubleSide, envMapIntensity: .55 });
  const M = {
    top: cloth(), short: cloth(), cap: cloth(),
    topThread: new THREE.MeshStandardMaterial({ roughness: .6 }),
    shortThread: new THREE.MeshStandardMaterial({ roughness: .6 }),
    capThread: new THREE.MeshStandardMaterial({ roughness: .6 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x9aa09c, metalness: .9, roughness: .32 }),
    trim: new THREE.MeshStandardMaterial({ color: 0xbfc4bd, roughness: .6 }),
    acid: new THREE.MeshStandardMaterial({ color: 0x8cf650, roughness: .5 }),
    seam: new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 1 })
  };

  M.short.bumpMap = M.cap.bumpMap = twill;
  return { M, knitCanvas, bump, jersey };
}
