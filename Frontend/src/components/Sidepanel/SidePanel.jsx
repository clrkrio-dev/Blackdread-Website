import { useEffect, useRef } from 'react';
import { ITEMS, STORE_URL } from '../data.js';

function Shop({ item, color }) {
  const it = ITEMS[item];
  return (
    <>
      <h2>Your pick</h2>
      <div className="item">
        <span>{it.name}<small>{it.colors[color][0]} · {it.note}</small></span>
        <span>₱{it.price.toLocaleString('en-PH')}</span>
      </div>
      <a className="btnline" href={STORE_URL} target="_blank" rel="noopener noreferrer">Open the store</a>
    </>
  );
}

const Details = () => (
  <>
    <h2>Details</h2>
    <p><b>280 GSM.</b> Heavyweight cotton that hangs square and keeps its shape.</p>
    <p><b>Boxy.</b> Wide shoulders, dropped sleeves, short body.</p>
    <p><b>Inked.</b> Screen printed with thick ink.</p>
    <p><b>Small batches.</b> Limited quantities, one colour run at a time.</p>
  </>
);

const About = () => (
  <>
    <h2>About</h2>
    <p>BLACKDREAD is a clothing label started in 2026. Dark colours, heavy cotton, and graphics that look sprayed on a wall at night.</p>
    <p>Nothing here is made to blend in.</p>
  </>
);

export default function SidePanel({ panel, item, color, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!panel) return;
    closeRef.current.focus();
    const esc = e => e.key === 'Escape' && onClose();
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [panel]);

  if (!panel) return null;
  return (
    <aside className="panel">
      <button type="button" className="x" ref={closeRef} onClick={onClose}>CLOSE</button>
      {panel === 'shop' && <Shop item={item} color={color} />}
      {panel === 'details' && <Details />}
      {panel === 'about' && <About />}
    </aside>
  );
}
