import Brand from '../Brand/Brand';
import { BRAND, SOCIALS } from '../../data/site';
import './LandingFooter.css';

// The landing page footer, aligned with the dashboard Footer, with the
// social/contact links in a horizontal row beside the wordmark.
export default function LandingFooter() {
  return (
    <footer className="landing-foot">
      <div className="wrap">
        <div className="landing-foot-top">
          <Brand />
          <ul className="landing-foot-social" aria-label="Social">
            {SOCIALS.map((link) => {
              const external = link.href.startsWith('http');
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="landing-foot-bot mono">
          <span>&copy; {BRAND.est} {BRAND.name}</span>
          <span>
            {BRAND.tagline} / Est. {BRAND.est}
          </span>
        </div>
      </div>
    </footer>
  );
}
