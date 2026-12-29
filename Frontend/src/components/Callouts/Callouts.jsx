import { useEffect, useRef } from 'react';

/* Each number: dot on the spot, slanted line, then a flat line to the number.
   Positions change every frame, so they are written straight to the DOM, not to React state. */
export default function Callouts({ viewer, details, detail, narrow, canvasRef, optsRef, cardRef, onDetail }) {
  const nodes = useRef(new Map());
  const node = title => {
    if (!nodes.current.has(title)) nodes.current.set(title, {});
    return nodes.current.get(title);
  };

  useEffect(() => {
    if (!viewer) return;
    viewer.setFrameListener(() => {
      const canvas = canvasRef.current, opts = optsRef.current, w = canvas.clientWidth;
      details.forEach(d => {
        const { el, lead, path, dot } = node(d.title);
        if (!el) return;
        const spot = viewer.project(d);
        el.hidden = !spot.visible; lead.style.display = spot.visible ? '' : 'none';
        if (!spot.visible) return;
        const x = canvas.offsetLeft + spot.x, y = canvas.offsetTop + spot.y;
        const rise = narrow ? 24 : 36, run = narrow ? 22 : 40;
        const up = y - rise - 16 > canvas.offsetTop ? -1 : 1, ey = y + rise * up;
        const top = opts.offsetTop - opts.offsetHeight / 2; /* the panel is centred with a transform */
        const beside = !narrow && ey > top - 14 && ey < top + opts.offsetHeight + 14;
        const min = beside ? opts.offsetLeft + opts.offsetWidth + 18 : canvas.offsetLeft + 18, max = canvas.offsetLeft + w - 18;
        let side = x < canvas.offsetLeft + w / 2 ? -1 : 1;
        const end = k => x + k * (rise + run);
        if (end(side) < min || end(side) > max) side = -side;
        let tip = end(side);
        /* the open detail stretches its flat line across to the card */
        if (d === detail && !narrow) {
          const edge = cardRef.current.getBoundingClientRect().left - canvas.getBoundingClientRect().left + canvas.offsetLeft - 16;
          if (edge > x + rise + run) { side = 1; tip = edge; }
        }
        path.setAttribute('d', `M${x} ${y}L${x + side * rise} ${ey}H${tip}`);
        dot.setAttribute('cx', x); dot.setAttribute('cy', y);
        el.style.transform = `translate(${tip}px,${ey}px)`;
      });
    });
    return () => viewer.setFrameListener(null);
  });

  return (
    <div>
      <svg className="leads" aria-hidden="true">
        {details.map(d => (
          <g key={d.title} ref={el => { node(d.title).lead = el; }} style={{ display: 'none' }}>
            <path ref={el => { node(d.title).path = el; }} />
            <circle ref={el => { node(d.title).dot = el; }} r="6" />
          </g>
        ))}
      </svg>
      {details.map((d, i) => (
        <button
          key={d.title} type="button" className="pin" hidden aria-label={d.title} aria-pressed={d === detail}
          ref={el => { node(d.title).el = el; }} onClick={() => onDetail(d)}
        >{i + 1}</button>
      ))}
    </div>
  );
}
