import { Link } from 'react-router-dom';
import Brand from '../Brand/Brand';
import { BRAND, NAV } from '../../data/site';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <Brand />
          <nav className="foot-nav" aria-label="Footer">
            {NAV.map((link) => (
              <Link key={link.href} to={link.href}>
                {link.label}
              </Link>
            ))}
            <a href="#top">Back to top</a>
          </nav>
        </div>
        <div className="foot-bot mono">
          <span>&copy; {BRAND.est} {BRAND.name}</span>
          <span>
            {BRAND.tagline} / Est. {BRAND.est}
          </span>
        </div>
      </div>
    </footer>
  );
}
