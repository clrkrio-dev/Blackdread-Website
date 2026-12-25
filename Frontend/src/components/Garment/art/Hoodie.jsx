import GarmentShell from './GarmentShell';
import { ribs } from './ribs';

const BODY = 'M135 84L100 98C72 132 44 250 34 330L80 340C86 272 94 196 102 154L106 392L294 392L298 154C306 196 314 272 320 340L366 330C356 250 328 132 300 98L265 84C245 108 155 108 135 84Z';
const HOOD_BACK = 'M128 92C112 26 150 6 200 6C250 6 288 26 272 92C250 112 150 112 128 92Z';

// the hood sits behind the body, so it is passed as `back`
const hoodBack = (
  <>
    <path className="gb" d={HOOD_BACK} />
    <path d={HOOD_BACK} fill="url(#gShade)" />
    <path className="s-dk" d={HOOD_BACK} />
    <path className="s-rim" d={HOOD_BACK} />
  </>
);

export default function Hoodie() {
  return (
    <GarmentShell d={BODY} back={hoodBack}>
      {/* hood opening and drawcords */}
      <path className="s-dk" d="M150 84C152 44 248 44 250 84C240 106 160 106 150 84Z" />
      <path className="s-ln s-w5" d="M135 84C155 108 245 108 265 84" />
      <path className="s-cord" d="M178 102L176 148M222 102L224 150" />
      <rect className="s-aglet" x="173" y="146" width="6" height="14" rx="2" />
      <rect className="s-aglet" x="221" y="148" width="6" height="14" rx="2" />
      {/* sleeve cuffs */}
      <path className="s-dk" d="M38 306L84 316L80 340L34 330Z" />
      <path className="s-dk" d="M362 306L316 316L320 340L366 330Z" />
      <path className="s-ln s-rib" d={`M46 308L44 332${ribs(53, 76, 7, 312, 336)}`} />
      <path className="s-ln s-rib" d={`M354 308L356 332${ribs(326, 347, 7, 312, 336)}`} />
      {/* hem */}
      <path className="s-dk" d="M105 370L295 370L294 392L106 392Z" />
      <path className="s-ln s-rib" d={ribs(112, 290, 9, 372, 392)} />
      {/* kangaroo pocket */}
      <path className="s-ln" d="M142 276L258 276L282 370L118 370Z" />
      <path className="s-hl" d="M144 279L256 279" />
      {/* sleeve seams */}
      <path className="s-ln" d="M96 176C86 226 72 286 64 322M304 176C314 226 328 286 336 322" />
      <path className="s-hl" d="M99 176C89 226 75 286 67 322M307 176C317 226 331 286 339 322" />
    </GarmentShell>
  );
}
