import { forwardRef, useEffect, useRef } from 'react';

const DetailCard = forwardRef(function DetailCard({ viewer, detail, details, color, onOpen, onClose }, ref) {
  const swatch = useRef(null);
  useEffect(() => {
    if (detail) viewer?.drawSwatch(swatch.current, detail);
  }, [viewer, detail, color]);

  const index = details.indexOf(detail);
  const step = k => onOpen(details[(index + k + details.length) % details.length]);

  return (
    <aside className="card" ref={ref} hidden={!detail} aria-live="polite">
      <span className="n">{detail && `DETAIL ${index + 1} OF ${details.length}`}</span>
      <h2>{detail?.title}</h2>
      <p>{detail?.text}</p>
      <figure>
        <canvas ref={swatch} width="480" height="240" role="img" aria-label="Illustration of the fabric texture up close" />
        <figcaption>Texture illustration, not a photo</figcaption>
      </figure>
      <div className="nav2">
        <button type="button" onClick={() => step(-1)}>Prev</button>
        <button type="button" onClick={() => step(1)}>Next</button>
        <button type="button" onClick={onClose}>Whole item</button>
      </div>
    </aside>
  );
});

export default DetailCard;
