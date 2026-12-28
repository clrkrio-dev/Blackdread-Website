import Brand from '../Brand/Brand';
import { BRAND, SOCIALS } from '../../data/site';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <Brand />
          <ul className="foot-social" aria-label="Social">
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
