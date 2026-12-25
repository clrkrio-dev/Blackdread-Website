import GarmentShell from './GarmentShell';

const CROWN = 'M96 262C92 120 146 70 200 70C254 70 308 120 304 262Z';
const BRIM = 'M70 258Q200 238 330 258C350 300 280 336 200 338C120 336 50 300 70 258Z';

export default function Cap() {
  return (
    // the cap is shorter than the other garments, so it is moved down to sit in the middle of the box
    <GarmentShell d={CROWN} transform="translate(0 40)">
      {/* panel seams */}
      <path className="s-ln" d="M200 74L200 250" />
      <path className="s-hl" d="M203 74L203 250" />
      <path className="s-ln" d="M196 76C146 114 126 190 124 256M204 76C254 114 274 190 276 256" />
      <path className="s-hl" d="M199 76C149 114 129 190 127 256M207 76C257 114 277 190 279 256" />
      {/* button */}
      <circle className="gb" cx="200" cy="72" r="8" />
      <circle className="s-dk" cx="200" cy="72" r="8" />
      {/* brim */}
      <path className="gb" d={BRIM} />
      <path className="s-dk" d={BRIM} />
      <path d={BRIM} fill="url(#gFade)" />
      <path className="s-ln s-dash" d="M84 272Q200 254 316 272" />
      <path className="s-rim" d={BRIM} />
    </GarmentShell>
  );
}
