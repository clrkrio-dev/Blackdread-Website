/* The close-up texture picture on the detail card. */
export function drawSwatch(c, d, { M, knitCanvas, logo }) {
  const g = c.getContext('2d'), col = '#' + M[d.mat].color.getHexString(), light = M[d.mat].color.getHSL({}).l > .25;
  g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
  g.globalAlpha = light ? .5 : .17; g.globalCompositeOperation = light ? 'multiply' : 'screen';
  g.drawImage(knitCanvas, 0, 0, 1024, 1024);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  const sh = g.createLinearGradient(0, 0, c.width, c.height);
  sh.addColorStop(0, 'rgba(255,255,255,.1)'); sh.addColorStop(.5, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.5)'); g.fillStyle = sh; g.fillRect(0, 0, c.width, c.height);
  if (d.kind === 'print') {
    const art = document.createElement('canvas'); art.width = 300; art.height = 242;
    const a = art.getContext('2d'); a.drawImage(logo.image, 0, 0, 300, 242); a.globalCompositeOperation = 'source-in'; a.fillStyle = light ? '#111' : '#e4e4e0'; a.fillRect(0, 0, 300, 242);
    a.globalCompositeOperation = 'source-atop'; a.globalAlpha = .18; a.drawImage(knitCanvas, 0, 0, 600, 600);
    g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowOffsetX = g.shadowOffsetY = 3; g.shadowBlur = 3; g.drawImage(art, 90, -1); g.shadowColor = 'transparent';
  } else {
    if (d.kind === 'rib') for (let x = 0; x < c.width; x += 26) {
      const v = g.createLinearGradient(x, 0, x + 26, 0);
      v.addColorStop(0, 'rgba(0,0,0,.6)'); v.addColorStop(.5, 'rgba(255,255,255,.16)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); g.fillStyle = v; g.fillRect(x, 0, 26, 200);
    }
    g.strokeStyle = '#' + (d.mat === 'short' ? M.shortThread : M.topThread).color.getHexString(); g.lineWidth = 4; g.setLineDash([16, 9]);
    [186, 206].forEach(y => { g.beginPath(); g.moveTo(0, y); g.lineTo(c.width, y); g.stroke(); });
  }
  g.setLineDash([]);
}
