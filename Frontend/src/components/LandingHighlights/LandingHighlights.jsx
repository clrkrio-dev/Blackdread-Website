import { BRAND, FREE_SHIP, SPECS } from '../../data/site';
import { peso } from '../../utils/format';
import './LandingHighlights.css';

// The highlight strip at the foot of the landing hero: the numbers and facts
// that define the site, taken from the same site data the dashboard uses.
const HIGHLIGHTS = [
  { value: `${SPECS[0].word} ${SPECS[0].unit}`, label: 'Heavyweight cotton' },
  { value: SPECS[3].word, label: 'Limited quantities' },
  { value: peso(FREE_SHIP), label: 'Free shipping over' },
  { value: `Est. ${BRAND.est}`, label: BRAND.name },
];

export default function LandingHighlights() {
  return (
    <ul className="wrap landing-highlights">
      {HIGHLIGHTS.map((item) => (
        <li key={item.label} className="landing-highlights-item">
          <span className="landing-highlights-value">{item.value}</span>
          <span className="mono landing-highlights-label">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
