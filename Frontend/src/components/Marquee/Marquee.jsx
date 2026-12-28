import { BRAND } from '../../data/site';
import './Marquee.css';

const REPEATS = 12;

export default function Marquee() {
  return (
    <div className="band" aria-hidden="true">
      <div className="band-track">
        {Array.from({ length: REPEATS }, (_, i) => (
          <span className="band-item" key={i}>
            <span>{BRAND.tagline}</span>
            <i />
            <span>Est. {BRAND.est}</span>
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
