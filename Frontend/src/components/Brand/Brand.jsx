import LogoMark from '../LogoMark/LogoMark';
import { BRAND } from '../../data/site';
import './Brand.css';

// The wordmark as a link back to the top of the page (header and footer).
export default function Brand() {
  return (
    <a className="brand" href="#top" aria-label={`${BRAND.name}, back to top`}>
      <LogoMark variant="letters" className="brand-mark" />
    </a>
  );
}
