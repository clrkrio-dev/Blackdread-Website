import GarmentShell from './GarmentShell';

const BODY = 'M155 38C175 26 225 26 245 38L300 58L376 148L330 187L300 128L306 402L94 402L100 128L70 187L24 148L100 58Z';

export default function Tee() {
  return (
    <GarmentShell d={BODY}>
      {/* collar */}
      <path className="s-dk" d="M155 38C175 26 225 26 245 38C232 72 168 72 155 38Z" />
      <path className="s-ln s-w7" d="M155 38C168 72 232 72 245 38" />
      <path className="s-hl" d="M158 46C172 76 228 76 242 46" />
      {/* sleeve seams */}
      <path className="s-ln" d="M100 58C96 88 98 108 100 128M300 58C304 88 302 108 300 128" />
      <path className="s-hl" d="M103 58C99 88 101 108 103 128M303 58C307 88 305 108 303 128" />
      {/* hem stitching */}
      <path className="s-ln s-dash" d="M97 389L303 389" />
      {/* folds */}
      <path className="s-ln" d="M138 250C150 300 140 345 150 392M264 236C252 292 264 340 254 392" />
      <path className="s-hl" d="M141 250C153 300 143 345 153 392M267 236C255 292 267 340 257 392" />
    </GarmentShell>
  );
}
