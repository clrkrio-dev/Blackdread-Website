import Tee from './art/Tee';
import Hoodie from './art/Hoodie';
import Shorts from './art/Shorts';
import Cap from './art/Cap';
import { PRINTS } from '../../data/prints';
import './Garment.css';

const ART = { tee: Tee, hood: Hoodie, shorts: Shorts, cap: Cap };

/** A drawn garment in the product's colour with the logo printed on it. */
export default function Garment({ product }) {
  const Art = ART[product.type];
  const print = PRINTS[product.print];

  return (
    <div className="garment" style={{ '--g': product.color, '--pc': product.ink }}>
      <Art />
      <span
        className="print mask-full"
        style={{ left: `${print.l}%`, top: `${print.t}%`, width: `${print.w}%` }}
      />
    </div>
  );
}
