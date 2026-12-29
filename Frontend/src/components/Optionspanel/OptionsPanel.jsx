import { forwardRef, useRef } from 'react';
import { ITEMS } from '../data.js';

const OptionsPanel = forwardRef(function OptionsPanel({ item, color, hoodUp, custom, onItem, onColor, onHood, onFile }, ref) {
  const file = useRef(null);
  return (
    <div className="opts" ref={ref}>
      <div>
        <h2>CHOOSE ITEM</h2>
        <div className="seg items">
          {Object.entries(ITEMS).map(([key, it]) => (
            <button key={key} type="button" aria-pressed={!custom && item === key} onClick={() => onItem(key)}>{it.name}</button>
          ))}
        </div>
      </div>
      <div>
        <h2>COLOR</h2>
        <div className="sw">
          {ITEMS[item].colors.map(([name, hex], i) => (
            <button key={name} type="button" style={{ background: hex }} aria-label={name} title={name} aria-pressed={color === i} onClick={() => onColor(i)} />
          ))}
        </div>
      </div>
      {item === 'hood' && (
        <div>
          <h2>HOOD</h2>
          <div className="seg">
            <button type="button" aria-pressed={hoodUp} onClick={() => onHood(true)}>Up</button>
            <button type="button" aria-pressed={!hoodUp} onClick={() => onHood(false)}>Down</button>
          </div>
        </div>
      )}
      <div>
        <h2>YOUR 3D FILE</h2>
        <div className="seg"><button type="button" onClick={() => file.current.click()}>Load .glb</button></div>
        <input type="file" ref={file} accept=".glb" hidden onChange={e => {
          const picked = e.target.files[0];
          e.target.value = '';
          if (picked) onFile(picked);
        }} />
      </div>
    </div>
  );
});

export default OptionsPanel;
